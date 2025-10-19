import { gql } from 'graphql-request';

export const QUERIES = {
  GET_CONTENTS: gql`
    query GetContents($projectId: ID!, $contentTypeId: ID, $status: ContentStatus, $limit: Int, $skip: Int) {
      contents(projectId: $projectId, contentTypeId: $contentTypeId, status: $status, limit: $limit, skip: $skip) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  GET_CONTENT: gql`
    query GetContent($id: ID!) {
      content(id: $id) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  GET_CONTENT_BY_SLUG: gql`
    query GetContentBySlug($projectId: ID!, $contentTypeId: ID, $slug: String!) {
      contentBySlug(projectId: $projectId, contentTypeId: $contentTypeId, slug: $slug) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  GET_CONTENT_TYPES: gql`
    query GetContentTypes($projectId: ID!) {
      contentTypes(projectId: $projectId) {
        id
        name
        slug
        description
        fields {
          name
          type
          label
          required
          unique
          validation {
            min
            max
            pattern
          }
          options
          referenceModel
        }
        projectId
        isPublished
        version
        createdAt
        updatedAt
      }
    }
  `,

  CREATE_CONTENT: gql`
    mutation CreateContent($input: CreateContentInput!) {
      createContent(input: $input) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  UPDATE_CONTENT: gql`
    mutation UpdateContent($id: ID!, $input: UpdateContentInput!) {
      updateContent(id: $id, input: $input) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  DELETE_CONTENT: gql`
    mutation DeleteContent($id: ID!) {
      deleteContent(id: $id)
    }
  `,

  PUBLISH_CONTENT: gql`
    mutation PublishContent($id: ID!) {
      publishContent(id: $id) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,

  ARCHIVE_CONTENT: gql`
    mutation ArchiveContent($id: ID!) {
      archiveContent(id: $id) {
        id
        title
        slug
        data
        status
        contentType {
          id
        }
        project {
          id
        }
        author {
          id
        }
        tags
        metadata {
          seoTitle
          seoDescription
          featuredImage
        }
        version
        publishedAt
        createdAt
        updatedAt
      }
    }
  `,
};