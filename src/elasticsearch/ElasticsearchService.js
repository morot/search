export class ElasticsearchService {
  constructor(apiKey) {
    this.client = new window.elastic.Elasticsearch({
      node: 'http://localhost:9200',
      auth: {
        apiKey: apiKey
      }
    });
  }

  async search(indexName, query, filters = {}) {
    try {
      const response = await this.client.search({
        index: indexName,
        body: {
          query: {
            bool: {
              must: [
                { match: { content: query } }
              ],
              filter: filters
            }
          }
        }
      });
      
      return {
        hits: response.hits.hits
      };
    } catch (error) {
      console.error('Search error:', error);
      return { hits: [] };
    }
  }
}