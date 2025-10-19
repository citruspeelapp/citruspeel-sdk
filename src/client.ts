import { GraphQLClient } from 'graphql-request';
import {
  CitrusPeelConfig,
  Content,
  ContentType,
  ContentQuery,
  ContentBySlugQuery,
  SDKResponse,
  SDKError,
  GraphQLResponse,
} from './types';
import { QUERIES } from './queries';

export class CitrusPeelClient {
  private client: GraphQLClient;
  private projectId: string;

  constructor(config: CitrusPeelConfig) {
    const endpoint = config.endpoint || 'http://localhost:3001/graphql';

    this.client = new GraphQLClient(endpoint, {
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    this.projectId = config.projectId;
  }

  // Map GraphQL response to SDK Content type
  private mapContent(graphqlContent: any): Content {
    return {
      ...graphqlContent,
      contentTypeId: graphqlContent.contentType?.id || graphqlContent.contentTypeId,
      projectId: graphqlContent.project?.id || graphqlContent.projectId,
      authorId: graphqlContent.author?.id || graphqlContent.authorId,
    };
  }

  // Get all contents with optional filtering
  async getContents(query: ContentQuery = {}): Promise<SDKResponse<Content[]>> {
    try {
      const variables = {
        projectId: this.projectId,
        contentTypeId: query.contentTypeId,
        status: query.status,
        limit: query.limit,
        skip: query.skip,
      };

      const response = await this.client.request<{ contents: any[] }>(
        QUERIES.GET_CONTENTS,
        variables
      );

      const mappedContents = response.contents.map(content => this.mapContent(content));

      return {
        data: mappedContents,
        total: mappedContents.length,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get a single content by ID
  async getContent(id: string): Promise<Content> {
    try {
      const response = await this.client.request<{ content: any }>(
        QUERIES.GET_CONTENT,
        { id }
      );

      return this.mapContent(response.content);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get content by slug (requires contentTypeId)
  async getContentBySlug(query: ContentBySlugQuery): Promise<Content> {
    try {
      const variables = {
        projectId: this.projectId,
        contentTypeId: query.contentTypeId,
        slug: query.slug,
      };

      const response = await this.client.request<{ contentBySlug: any }>(
        QUERIES.GET_CONTENT_BY_SLUG,
        variables
      );

      return this.mapContent(response.contentBySlug);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get content by slug without knowing the content type
  // This is a convenience method that calls getContentBySlug with only the slug
  async findContentBySlug(slug: string): Promise<Content> {
    return this.getContentBySlug({ slug });
  }

  // Get all content types for the project
  async getContentTypes(): Promise<SDKResponse<ContentType[]>> {
    try {
      const response = await this.client.request<{ contentTypes: ContentType[] }>(
        QUERIES.GET_CONTENT_TYPES,
        { projectId: this.projectId }
      );

      return {
        data: response.contentTypes,
        total: response.contentTypes.length,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Create new content (requires write permission)
  async createContent(input: {
    title: string;
    slug: string;
    contentTypeId: string;
    data: Record<string, any>;
    status?: 'DRAFT' | 'PUBLISHED';
    tags?: string[];
    metadata?: {
      seoTitle?: string;
      seoDescription?: string;
      featuredImage?: string;
    };
  }): Promise<Content> {
    try {
      const contentInput = {
        ...input,
        projectId: this.projectId,
        status: input.status || 'DRAFT',
        tags: input.tags || [],
        metadata: input.metadata || {},
      };

      const response = await this.client.request<{ createContent: any }>(
        QUERIES.CREATE_CONTENT,
        { input: contentInput }
      );

      return this.mapContent(response.createContent);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update existing content (requires write permission)
  async updateContent(id: string, input: {
    title?: string;
    data?: Record<string, any>;
    status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
    tags?: string[];
    metadata?: {
      seoTitle?: string;
      seoDescription?: string;
      featuredImage?: string;
    };
  }): Promise<Content> {
    try {
      const response = await this.client.request<{ updateContent: any }>(
        QUERIES.UPDATE_CONTENT,
        { id, input }
      );

      return this.mapContent(response.updateContent);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Delete content (requires delete permission)
  async deleteContent(id: string): Promise<boolean> {
    try {
      const response = await this.client.request<{ deleteContent: boolean }>(
        QUERIES.DELETE_CONTENT,
        { id }
      );

      return response.deleteContent;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Publish content (requires write permission)
  async publishContent(id: string): Promise<Content> {
    try {
      const response = await this.client.request<{ publishContent: any }>(
        QUERIES.PUBLISH_CONTENT,
        { id }
      );

      return this.mapContent(response.publishContent);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Archive content (requires write permission)
  async archiveContent(id: string): Promise<Content> {
    try {
      const response = await this.client.request<{ archiveContent: any }>(
        QUERIES.ARCHIVE_CONTENT,
        { id }
      );

      return this.mapContent(response.archiveContent);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get published content only (convenience method)
  async getPublishedContents(contentTypeId?: string): Promise<SDKResponse<Content[]>> {
    return this.getContents({
      status: 'PUBLISHED',
      contentTypeId,
    });
  }

  // Error handler
  private handleError(error: any): SDKError {
    if (error.response?.errors?.length > 0) {
      const graphqlError = error.response.errors[0];
      return {
        message: graphqlError.message,
        code: 'GRAPHQL_ERROR',
        details: graphqlError,
      };
    }

    if (error.message) {
      return {
        message: error.message,
        code: 'NETWORK_ERROR',
        details: error,
      };
    }

    return {
      message: 'An unknown error occurred',
      code: 'UNKNOWN_ERROR',
      details: error,
    };
  }
}