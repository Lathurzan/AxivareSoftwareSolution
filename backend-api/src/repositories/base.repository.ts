import { Model, FilterQuery, UpdateQuery, QueryOptions, ProjectionType, PipelineStage } from 'mongoose';
import { IBaseDocument, IPaginationQuery, IPaginationMeta } from '../interfaces/base.interface';

export interface IPaginatedResult<T> {
  data: T[];
  meta: IPaginationMeta;
}

export abstract class BaseRepository<T extends IBaseDocument> {
  protected constructor(protected readonly model: Model<T>) {}

  public async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  public async findById(id: string, projection?: ProjectionType<T>, options?: QueryOptions<T>): Promise<T | null> {
    return this.model.findOne({ _id: id, isDeleted: false } as FilterQuery<T>, projection, options).exec();
  }

  public async findOne(filter: FilterQuery<T>, projection?: ProjectionType<T>, options?: QueryOptions<T>): Promise<T | null> {
    const combinedFilter = { isDeleted: false, ...filter } as FilterQuery<T>;
    return this.model.findOne(combinedFilter, projection, options).exec();
  }

  public async findMany(filter: FilterQuery<T> = {}, projection?: ProjectionType<T>, options?: QueryOptions<T>): Promise<T[]> {
    const combinedFilter = { isDeleted: false, ...filter } as FilterQuery<T>;
    return this.model.find(combinedFilter, projection, options).exec();
  }

  public async findPaginated(
    query: IPaginationQuery = {},
    customFilter: FilterQuery<T> = {},
    searchFields: string[] = []
  ): Promise<IPaginatedResult<T>> {
    const page = Math.max(1, query.page || 1);
    const limit = Math.max(1, Math.min(100, query.limit || 10));
    const skip = (page - 1) * limit;

    const filter: FilterQuery<T> = {
      isDeleted: query.isDeleted !== undefined ? query.isDeleted : false,
      ...customFilter,
    };

    if (query.isActive !== undefined) {
      (filter as Record<string, unknown>).isActive = query.isActive;
    }

    if (query.search && searchFields.length > 0) {
      const searchRegex = new RegExp(query.search, 'i');
      (filter as Record<string, unknown>).$or = searchFields.map((field) => ({
        [field]: searchRegex,
      }));
    }

    const sortField = query.sortBy || 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 1 : -1;
    const sortOptions = { [sortField]: sortOrder };

    const [data, totalItems] = await Promise.all([
      this.model.find(filter).sort(sortOptions as Record<string, 1 | -1>).skip(skip).limit(limit).lean().exec(),
      this.model.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      data: data as unknown as T[],
      meta: {
        page,
        limit,
        totalItems,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  public async updateById(id: string, update: UpdateQuery<T>, options?: QueryOptions<T>): Promise<T | null> {
    return this.model
      .findOneAndUpdate({ _id: id, isDeleted: false } as FilterQuery<T>, update, { new: true, ...options })
      .exec();
  }

  public async updateOne(filter: FilterQuery<T>, update: UpdateQuery<T>, options?: QueryOptions<T>): Promise<T | null> {
    const combinedFilter = { isDeleted: false, ...filter } as FilterQuery<T>;
    return this.model.findOneAndUpdate(combinedFilter, update, { new: true, ...options }).exec();
  }

  public async softDeleteById(id: string, updatedBy?: string): Promise<T | null> {
    return this.model
      .findOneAndUpdate(
        { _id: id, isDeleted: false } as FilterQuery<T>,
        { isDeleted: true, updatedBy } as UpdateQuery<T>,
        { new: true }
      )
      .exec();
  }

  public async hardDeleteById(id: string): Promise<boolean> {
    const result = await this.model.deleteOne({ _id: id } as FilterQuery<T>).exec();
    return result.deletedCount > 0;
  }

  public async count(filter: FilterQuery<T> = {}): Promise<number> {
    const combinedFilter = { isDeleted: false, ...filter } as FilterQuery<T>;
    return this.model.countDocuments(combinedFilter).exec();
  }

  public async aggregate<R = unknown>(pipeline: PipelineStage[]): Promise<R[]> {
    return this.model.aggregate<R>(pipeline).exec();
  }
}
