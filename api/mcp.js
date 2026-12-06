const COMPANY_OVERVIEW = `# Bento Clay Tech

Bento Clay Tech manufactures and exports attapulgite (palygorskite) powder and granules from Bhavnagar, Gujarat, India.

## Products
- API 13A Section 12 attapulgite powder: https://bentoclayclaytech.com/products/api-13a-section-12-attapulgite-powder
- Salt gel attapulgite powder: https://bentoclayclaytech.com/products/salt-gel-attapulgite-powder
- Premium 325 mesh attapulgite powder: https://bentoclayclaytech.com/products/premium-325-attapulgite-powder
- Flux Fine-200 foundry grade: https://bentoclayclaytech.com/products/flux-fine-200-attapulgite-powder
- Natural attapulgite powder: https://bentoclayclaytech.com/products/attapulgite-natural-powder
- Natural attapulgite granules, 1-5 mm: https://bentoclayclaytech.com/products/attapulgite-natural-granules-1-5mm

## Contact
Request a quote at https://bentoclayclaytech.com/contact, call or WhatsApp +91-7435818628, or email dipak@bentoclay.com.
`;

const resource = {
  name: 'company_overview',
  title: 'Bento Clay Tech company overview',
  uri: 'bentoclay://company/overview',
  description: 'Company identity, location, products, and contact details.',
  mimeType: 'text/markdown'
};

function reply(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(body === null ? '' : JSON.stringify(body));
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { error: 'Use POST with a JSON-RPC request.' });
  }
  const accept = req.headers.accept || '';
  if (!accept.includes('application/json') || !accept.includes('text/event-stream')) {
    return reply(res, 406, { error: 'Accept must include application/json and text/event-stream.' });
  }

  const { jsonrpc, id, method, params } = req.body || {};
  if (jsonrpc !== '2.0' || typeof method !== 'string') {
    return reply(res, 400, { jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid Request' } });
  }
  if (method.startsWith('notifications/')) return reply(res, 202, null);
  if (id === undefined) {
    return reply(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request id is required' } });
  }

  let result;
  switch (method) {
    case 'initialize':
      result = {
        protocolVersion: '2025-06-18',
        capabilities: { resources: {} },
        serverInfo: { name: 'bentoclay-content', title: 'Bento Clay Tech Content', version: '1.0.0' },
        instructions: 'Read-only public company and product information.'
      };
      break;
    case 'ping':
      result = {};
      break;
    case 'resources/list':
      result = { resources: [resource] };
      break;
    case 'resources/read':
      if (params?.uri !== resource.uri) {
        return reply(res, 200, { jsonrpc: '2.0', id, error: { code: -32002, message: 'Resource not found' } });
      }
      result = { contents: [{ uri: resource.uri, mimeType: resource.mimeType, text: COMPANY_OVERVIEW }] };
      break;
    default:
      return reply(res, 200, { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
  }

  return reply(res, 200, { jsonrpc: '2.0', id, result });
}
