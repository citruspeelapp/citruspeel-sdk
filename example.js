// Example usage of the CitrusPeel SDK
const { createClient } = require('./dist/index.js');

const client = createClient({
  projectId: '68b2e522532b277c9f798885',
  apiKey: 'cp_fbe7597929a4112da031e9eea1de79da1f7ec1af8bec06f9094e481179863706',
  endpoint: 'http://localhost:3001/graphql'
});

async function testSDK() {
  try {
    console.log('🧪 Testing CitrusPeel SDK...\n');

    // Test getting published content
    console.log('📄 Fetching published content...');
    const publishedContent = await client.getPublishedContents();
    console.log(`✅ Found ${publishedContent.total} published items`);
    
    if (publishedContent.data.length > 0) {
      const firstContent = publishedContent.data[0];
      console.log(`   └─ First item: "${firstContent.title}" (${firstContent.slug})`);
      
      // Test getting specific content by ID
      console.log('\n🔍 Fetching specific content by ID...');
      const specificContent = await client.getContent(firstContent.id);
      console.log(`✅ Retrieved: "${specificContent.title}"`);
    }

    console.log('\n🎯 SDK test completed successfully! 🎉');

  } catch (error) {
    console.error('❌ SDK test failed:', error.message);
    console.error('Code:', error.code);
  }
}

testSDK();