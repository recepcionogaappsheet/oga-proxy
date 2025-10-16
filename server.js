const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Proxy OGA funcionando',
    timestamp: new Date().toISOString()
  });
});

// Ruta principal del proxy
app.post('/proxy', async (req, res) => {
  try {
    const { url, method, headers, data } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL es requerida' });
    }

    console.log(`[${new Date().toISOString()}] ${method || 'GET'} ${url}`);

    // Hacer la petición real
    const config = {
      method: method || 'get',
      url: url,
      headers: headers || {},
      timeout: 30000
    };

    // Si hay data y es POST, agregarlo
    if (data && (method === 'post' || method === 'POST')) {
      config.data = data;
    }

    const response = await axios(config);

    // Devolver la respuesta
    res.json({
      statusCode: response.status,
      headers: response.headers,
      data: response.data
    });

  } catch (error) {
    console.error('Error en proxy:', error.message);
    
    if (error.response) {
      // El servidor respondió con un código de error
      res.json({
        statusCode: error.response.status,
        headers: error.response.headers,
        data: error.response.data
      });
    } else {
      // Error de red o timeout
      res.status(500).json({
        error: error.message,
        statusCode: 500
      });
    }
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
});