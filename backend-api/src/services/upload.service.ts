import { cloudinaryService, ICloudinaryUploadResult } from '../cloudinary/cloudinary.service';
import { CloudinaryFolder, CLOUDINARY_FOLDERS, AuditAction } from '../constants';
import { AppError } from '../utils/appError';
import { auditLogService } from './auditLog.service';

export class UploadService {
  public async uploadFile(
    file: Express.Multer.File,
    folder: string,
    userId?: string
  ): Promise<ICloudinaryUploadResult> {
    if (!file) {
      throw new AppError('No file provided for upload', 400);
    }

    const validFolder = CLOUDINARY_FOLDERS.includes(folder as CloudinaryFolder)
      ? (folder as CloudinaryFolder)
      : 'gallery';

    const isPdfOrDoc =
      file.mimetype === 'application/pdf' ||
      file.mimetype === 'application/msword' ||
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    const resourceType = isPdfOrDoc ? 'raw' : 'image';

    const result = await cloudinaryService.uploadBuffer(file.buffer, validFolder, file.originalname, resourceType);

    await auditLogService.logAction(AuditAction.ADMIN_ACTIVITY, 'Upload', {
      userId,
      details: { publicId: result.public_id, folder: result.folder, bytes: result.bytes },
    });

    return result;
  }
}

export const uploadService = new UploadService();
