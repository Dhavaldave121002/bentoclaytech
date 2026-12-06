<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond($status, $payload) {
  http_response_code($status);
  if ($payload !== null) {
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
  }
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Allow: POST');
  respond(405, ['error' => 'Use POST with a JSON-RPC request.']);
}
$accept = $_SERVER['HTTP_ACCEPT'] ?? '';
if (strpos($accept, 'application/json') === false || strpos($accept, 'text/event-stream') === false) {
  respond(406, ['error' => 'Accept must include application/json and text/event-stream.']);
}

$request = json_decode(file_get_contents('php://input'), true);
$id = $request['id'] ?? null;
$method = $request['method'] ?? null;
if (!is_array($request) || ($request['jsonrpc'] ?? null) !== '2.0' || !is_string($method)) {
  respond(400, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32600, 'message' => 'Invalid Request']]);
}
if (strpos($method, 'notifications/') === 0) respond(202, null);
if (!array_key_exists('id', $request)) {
  respond(400, ['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32600, 'message' => 'Request id is required']]);
}

$resource = [
  'name' => 'company_overview',
  'title' => 'Bento Clay Tech company overview',
  'uri' => 'bentoclay://company/overview',
  'description' => 'Company identity, location, products, and contact details.',
  'mimeType' => 'text/markdown'
];

switch ($method) {
  case 'initialize':
    $result = [
      'protocolVersion' => '2025-06-18',
      'capabilities' => ['resources' => (object)[]],
      'serverInfo' => ['name' => 'bentoclay-content', 'title' => 'Bento Clay Tech Content', 'version' => '1.0.0'],
      'instructions' => 'Read-only public company and product information.'
    ];
    break;
  case 'ping':
    $result = (object)[];
    break;
  case 'resources/list':
    $result = ['resources' => [$resource]];
    break;
  case 'resources/read':
    if (($request['params']['uri'] ?? null) !== $resource['uri']) {
      respond(200, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32002, 'message' => 'Resource not found']]);
    }
    $text = "# Bento Clay Tech\n\nBento Clay Tech manufactures and exports attapulgite (palygorskite) powder and granules from Bhavnagar, Gujarat, India.\n\n## Products\n- API 13A Section 12: https://bentoclayclaytech.com/products/api-13a-section-12-attapulgite-powder\n- Salt gel: https://bentoclayclaytech.com/products/salt-gel-attapulgite-powder\n- Premium 325 mesh: https://bentoclayclaytech.com/products/premium-325-attapulgite-powder\n- Flux Fine-200: https://bentoclayclaytech.com/products/flux-fine-200-attapulgite-powder\n- Natural powder: https://bentoclayclaytech.com/products/attapulgite-natural-powder\n- Natural granules, 1-5 mm: https://bentoclayclaytech.com/products/attapulgite-natural-granules-1-5mm\n\n## Contact\nRequest a quote at https://bentoclayclaytech.com/contact, call or WhatsApp +91-7435818628, or email dipak@bentoclay.com.\n";
    $result = ['contents' => [['uri' => $resource['uri'], 'mimeType' => $resource['mimeType'], 'text' => $text]]];
    break;
  default:
    respond(200, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32601, 'message' => 'Method not found']]);
}

respond(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
