// Client configuration
export interface CitrusPeelConfig {
  projectId: string;
  apiKey: string;
  endpoint?: string;
  timeout?: number;
}

// Content types
export interface Content {
  id: string;
  title: string;
  slug: string;
  data: Record<string, any>;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  contentTypeId: string;
  projectId: string;
  authorId: string;
  tags: string[];
  metadata: {
    seoTitle?: string;
    seoDescription?: string;
    featuredImage?: string;
  };
  version: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentType {
  id: string;
  name: string;
  slug: string;
  description?: string;
  fields: Field[];
  projectId: string;
  isPublished: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface Field {
  name: string;
  type: 'text' | 'richtext' | 'number' | 'boolean' | 'date' | 'image' | 'reference' | 'json';
  label: string;
  required: boolean;
  unique?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
  options?: string[];
  referenceModel?: string;
  description?: string;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description?: string;
  ownerId: string;
  collaborators: string[];
  settings: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

// Query options
export interface ContentQuery {
  contentTypeId?: string;
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  limit?: number;
  skip?: number;
  tags?: string[];
  sort?: string;
}

export interface ContentBySlugQuery {
  contentTypeId?: string;
  slug: string;
}

// SDK Response types
export interface SDKResponse<T> {
  data: T;
  total?: number;
}

export interface SDKError {
  message: string;
  code?: string;
  details?: any;
}

// GraphQL types
export interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{
    message: string;
    locations?: Array<{
      line: number;
      column: number;
    }>;
    path?: string[];
  }>;
}