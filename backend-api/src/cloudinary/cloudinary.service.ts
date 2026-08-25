import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { env } from '../config/env.config';
import { CloudinaryFolder } from '../constants';
import { AppError } from '../utils/appError';
import { logger } from '../logs/logger';

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: true,
});

export interface ICloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
  bytes: number;
  format: string;
  folder: string;
}

export class CloudinaryService {
  public async uploadBuffer(
    buffer: Buffer,
    folder: CloudinaryFolder,
    filename?: string,
    resourceType: 'image' | 'raw' | 'auto' = 'auto'
  ): Promise<ICloudinaryUploadResult> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `axivare/${folder}`,
          public_id: filename ? filename.replace(/\.[^/.]+$/, '') : undefined,
          resource_type: resourceType,
          quality: 'auto',
          fetch_format: 'auto',
        },
        (error, result: UploadApiResponse | undefined) => {
          if (error || !result) {
            logger.error({ error }, 'Cloudinary upload error');
            return reject(new AppError('Failed to upload file to Cloudinary', 500));
          }

          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id,
            width: result.width,
            height: result.height,
            bytes: result.bytes,
            format: result.format || 'unknown',
            folder,
          });
        }
      );

      uploadStream.end(buffer);
    });
  }

  public async deleteFile(publicId: string, resourceType: 'image' | 'raw' = 'image'): Promise<boolean> {
    try {
      const result = await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
      return result.result === 'ok';
    } catch (error) {
      logger.error({ error, publicId }, 'Cloudinary delete error');
      return false;
    }
  }
}

export const cloudinaryService = new CloudinaryService();
