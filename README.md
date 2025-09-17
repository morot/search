# Elasticsearch Search Application

A modern search interface built with Vue.js and Elasticsearch integration.

## Features

- Search interface with filters and sorting
- Responsive design using PrimeVue components
- Elasticsearch API integration
- Pagination and results management
- Search term highlighting

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/elasticsearch-search-app.git
```

2. Install dependencies:
```bash
cd elasticsearch-search-app
npm install
```

3. Configure your Elasticsearch API:
```bash
# Create or update the .env file with your Elasticsearch credentials
echo "VUE_APP_ES_API_KEY=your_api_key_here
VUE_APP_ES_API_URL=https://your-elasticsearch-url.com" > .env
```

4. Run the application:
```bash
npm run serve
```

The application will start on port 8080 by default:
```
http://localhost:8080
```

## Building for Production

To build the application for production:

```bash
npm run build
```

The built files will be stored in the `dist/` directory.

## Project Structure

```
.
├── public/                 # Public assets
├── src/                   # Source files
│   ├── elasticsearch/     # Elasticsearch API service
│   │   └── ElasticsearchService.js
│   ├── search/            # Search components
│   │   ├── SearchPage.vue
│   │   ├── SearchBar.vue
│   │   ├── SearchFilters.vue
│   │   └── SearchResults.vue
│   ├── App.vue             # Main application component
│   ├── main.js             # Main entry point
│   └── store.js           # Centralized state management
├── .env                   # Environment variables
└── package.json           # Project dependencies
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature-name`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature-name`)
5. Open a Pull Request

Please make sure to test your changes thoroughly before submitting a PR.

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Contact

Your Name - [your.email@example.com](mailto:your.email@example.com)