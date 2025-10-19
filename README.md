# CitrusPeel JavaScript SDK

Official JavaScript SDK for CitrusPeel headless CMS. Build fast, modern websites with type-safe content management.

## Installation

```bash
npm install @citruspeelapp/client
# or
yarn add @citruspeelapp/client
```

## Quick Start

```javascript
import { createClient } from '@citruspeelapp/client';

const client = createClient({
  projectId: 'your-project-id',
  apiKey: 'cp_your-api-key-here',
  endpoint: 'https://api.citruspeel.dev/graphql', // optional, defaults to localhost
});

// Get all published blog posts
const posts = await client.getPublishedContents('blog-post-content-type-id');

console.log(posts.data); // Array of blog posts
```

## Configuration

```javascript
const client = createClient({
  projectId: 'your-project-id',    // Required: Your CitrusPeel project ID
  apiKey: 'cp_your-api-key',       // Required: API key with appropriate permissions
  endpoint: 'https://your-api.com/graphql', // Optional: Custom API endpoint
  timeout: 10000                   // Optional: Request timeout in ms (default: 10000)
});
```

## Usage Examples

### Getting Content

#### Get All Content

```javascript
// Get all published content
const publishedContent = await client.getPublishedContents();

// Get content by type
const blogPosts = await client.getPublishedContents('blog-post-type-id');

// Get all content with advanced filtering
const response = await client.getContents({
  contentTypeId: 'blog-post-type-id',
  status: 'PUBLISHED'
});
console.log(response.data);  // Array of content items
console.log(response.total); // Number of items returned
```

#### Get Latest N Items (Limiting Results)

```javascript
// Get the latest 3 blog posts
const response = await client.getContents({
  contentTypeId: 'blog-post-type-id',
  status: 'PUBLISHED',
  limit: 3
});
console.log(response.data); // Array of 3 most recent posts

// Get top 5 articles
const articles = await client.getContents({
  contentTypeId: 'article-type-id',
  status: 'PUBLISHED',
  limit: 5
});
```

#### Pagination with Skip and Limit

```javascript
// Get items 10-20 (page 2 with 10 items per page)
const page2 = await client.getContents({
  contentTypeId: 'blog-post-type-id',
  status: 'PUBLISHED',
  skip: 10,
  limit: 10
});

// Helper function for pagination
function getPage(pageNumber, pageSize = 10) {
  return client.getContents({
    contentTypeId: 'blog-post-type-id',
    status: 'PUBLISHED',
    skip: (pageNumber - 1) * pageSize,
    limit: pageSize
  });
}

// Get page 3
const page3 = await getPage(3);
```

#### Get Individual Content by ID

```javascript
// Get specific content by ID
const post = await client.getContent('content-id');
console.log(post.title);
console.log(post.data);
console.log(post.metadata);
```

#### Get Individual Content by Slug

```javascript
// Get content by slug
const post = await client.getContentBySlug({
  contentTypeId: 'blog-post-type-id',
  slug: 'my-awesome-post'
});
console.log(post.title);
console.log(post.data);
```

#### Get All Content Types

```javascript
// Get all content types
const contentTypes = await client.getContentTypes();
contentTypes.data.forEach(type => {
  console.log(`${type.name} - ${type.slug}`);
  type.fields.forEach(field => {
    console.log(`  - ${field.label} (${field.type})`);
  });
});
```

### Working with Images

CitrusPeel content can include images stored in your media library. Images are referenced in the content's `data` field or `metadata` field.

#### Get Content with a Single Image

```javascript
// Get a blog post with a featured image
const post = await client.getContent('content-id');

// Access image from the data field
if (post.data.image) {
  console.log('Image URL:', post.data.image);
}

// Access featured image from metadata
if (post.metadata.featuredImage) {
  console.log('Featured Image:', post.metadata.featuredImage);
}

// Example: Render in HTML
const imageHtml = post.data.heroImage
  ? `<img src="${post.data.heroImage}" alt="${post.title}" />`
  : '';
```

#### Get Content with Multiple Images (Gallery)

```javascript
// Get content with a gallery of images
const portfolio = await client.getContent('portfolio-id');

// Access gallery array
if (portfolio.data.gallery && Array.isArray(portfolio.data.gallery)) {
  portfolio.data.gallery.forEach((imageUrl, index) => {
    console.log(`Image ${index + 1}:`, imageUrl);
  });
}

// Example: Create image gallery HTML
const galleryHtml = portfolio.data.gallery?.map(url =>
  `<img src="${url}" alt="Gallery image" />`
).join('');
```

#### Complete Example: Blog Posts with Images

```javascript
// Get latest 5 blog posts with featured images
const response = await client.getContents({
  contentTypeId: 'blog-post',
  status: 'PUBLISHED',
  limit: 5
});

response.data.forEach(post => {
  console.log('Title:', post.title);
  console.log('Slug:', post.slug);

  // Multiple ways to access images
  if (post.metadata.featuredImage) {
    console.log('Featured Image:', post.metadata.featuredImage);
  }

  if (post.data.heroImage) {
    console.log('Hero Image:', post.data.heroImage);
  }

  if (post.data.thumbnail) {
    console.log('Thumbnail:', post.data.thumbnail);
  }

  console.log('---');
});
```

#### React Component with Images

```javascript
function BlogPostCard({ post }) {
  return (
    <article>
      {post.metadata.featuredImage && (
        <img
          src={post.metadata.featuredImage}
          alt={post.title}
          style={{ width: '100%', height: 'auto' }}
        />
      )}
      <h2>{post.title}</h2>
      <p>{post.data.excerpt}</p>
    </article>
  );
}

// Usage
function BlogList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      const response = await client.getContents({
        contentTypeId: 'blog-post',
        status: 'PUBLISHED',
        limit: 6
      });
      setPosts(response.data);
    }
    fetchPosts();
  }, []);

  return (
    <div>
      {posts.map(post => (
        <BlogPostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
```

#### Next.js Image Optimization

```javascript
import Image from 'next/image';

export default async function BlogPost({ params }) {
  const post = await client.getContentBySlug({
    contentTypeId: 'blog-post',
    slug: params.slug
  });

  return (
    <article>
      <h1>{post.title}</h1>

      {post.metadata.featuredImage && (
        <Image
          src={post.metadata.featuredImage}
          alt={post.title}
          width={1200}
          height={630}
          priority
        />
      )}

      <div dangerouslySetInnerHTML={{ __html: post.data.body }} />

      {/* Gallery example */}
      {post.data.gallery && (
        <div className="gallery">
          {post.data.gallery.map((imageUrl, index) => (
            <Image
              key={index}
              src={imageUrl}
              alt={`Gallery image ${index + 1}`}
              width={400}
              height={300}
            />
          ))}
        </div>
      )}
    </article>
  );
}
```

### Creating Content (requires write permission)

```javascript
const newPost = await client.createContent({
  title: 'My New Blog Post',
  slug: 'my-new-blog-post',
  contentTypeId: 'blog-post-type-id',
  data: {
    body: 'This is the blog post content...',
    excerpt: 'Short description',
    featuredImage: 'https://example.com/image.jpg'
  },
  status: 'DRAFT', // or 'PUBLISHED'
  tags: ['technology', 'javascript'],
  metadata: {
    seoTitle: 'My New Blog Post - Tech Blog',
    seoDescription: 'An awesome blog post about technology'
  }
});
```

### Updating Content (requires write permission)

```javascript
const updatedPost = await client.updateContent('content-id', {
  title: 'Updated Title',
  status: 'PUBLISHED',
  data: {
    body: 'Updated content...'
  }
});

// Publish content
const publishedPost = await client.publishContent('content-id');

// Archive content
const archivedPost = await client.archiveContent('content-id');
```

### Deleting Content (requires delete permission)

```javascript
const deleted = await client.deleteContent('content-id');
console.log(deleted); // true if successful
```

## TypeScript Support

The SDK is built with TypeScript and provides full type safety:

```typescript
import { createClient, Content, ContentType } from '@citruspeelapp/client';

const client = createClient({
  projectId: 'your-project-id',
  apiKey: 'cp_your-api-key'
});

// Fully typed responses
const posts: Content[] = (await client.getPublishedContents()).data;
const contentTypes: ContentType[] = (await client.getContentTypes()).data;

// Type-safe content creation
const newPost: Content = await client.createContent({
  title: 'TypeScript Post',
  slug: 'typescript-post',
  contentTypeId: 'blog-type-id',
  data: {
    body: 'Content written with type safety!'
  }
});
```

## Next.js Integration

### App Router (app directory)

```javascript
// app/blog/page.js
import { createClient } from '@citruspeelapp/client';

const client = createClient({
  projectId: process.env.CITRUSPEEL_PROJECT_ID,
  apiKey: process.env.CITRUSPEEL_API_KEY,
});

export default async function BlogPage() {
  const posts = await client.getPublishedContents('blog-post-type-id');

  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.data.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: post.data.body }} />
        </article>
      ))}
    </div>
  );
}

// Dynamic routes: app/blog/[slug]/page.js
export default async function BlogPost({ params }) {
  const post = await client.getContentBySlug({
    contentTypeId: 'blog-post-type-id',
    slug: params.slug
  });

  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.data.body }} />
    </article>
  );
}

// Generate static params for better performance
export async function generateStaticParams() {
  const posts = await client.getPublishedContents('blog-post-type-id');
  
  return posts.data.map(post => ({
    slug: post.slug
  }));
}
```

### Pages Router (pages directory)

```javascript
// pages/blog/[slug].js
import { createClient } from '@citruspeelapp/client';

const client = createClient({
  projectId: process.env.CITRUSPEEL_PROJECT_ID,
  apiKey: process.env.CITRUSPEEL_API_KEY,
});

export async function getStaticProps({ params }) {
  const post = await client.getContentBySlug({
    contentTypeId: 'blog-post-type-id',
    slug: params.slug
  });

  return {
    props: { post },
    revalidate: 60 // ISR: revalidate every 60 seconds
  };
}

export async function getStaticPaths() {
  const posts = await client.getPublishedContents('blog-post-type-id');
  
  const paths = posts.data.map(post => ({
    params: { slug: post.slug }
  }));

  return {
    paths,
    fallback: 'blocking'
  };
}

export default function BlogPost({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.data.body }} />
    </article>
  );
}
```

## React Integration

```javascript
// Custom hook for content fetching
import { useState, useEffect } from 'react';
import { createClient } from '@citruspeelapp/client';

const client = createClient({
  projectId: process.env.REACT_APP_CITRUSPEEL_PROJECT_ID,
  apiKey: process.env.REACT_APP_CITRUSPEEL_API_KEY,
});

export function useBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await client.getPublishedContents('blog-post-type-id');
        setPosts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return { posts, loading, error };
}

// Usage in component
function BlogList() {
  const { posts, loading, error } = useBlogPosts();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.data.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
```

## Error Handling

```javascript
try {
  const posts = await client.getPublishedContents();
  console.log(posts.data);
} catch (error) {
  console.error('Error:', error.message);
  console.error('Code:', error.code);
  console.error('Details:', error.details);
  
  // Handle specific error types
  if (error.code === 'GRAPHQL_ERROR') {
    // Handle GraphQL errors (permissions, validation, etc.)
  } else if (error.code === 'NETWORK_ERROR') {
    // Handle network errors
  }
}
```

## API Key Permissions

Your API key must have the appropriate permissions for the operations you want to perform:

- **Read permission**: Required for `getContents()`, `getContent()`, `getContentBySlug()`
- **Write permission**: Required for `createContent()`, `updateContent()`, `publishContent()`, `archiveContent()`
- **Delete permission**: Required for `deleteContent()`

## Rate Limits

API keys have built-in rate limiting. The SDK will throw an error if you exceed your API key's rate limits.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this SDK.

## License

MIT License - see [LICENSE](LICENSE) for details.