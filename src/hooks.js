// export async function handle({ request, resolve }) {
// 	console.log('HOOKED requesat');
// 	const response = await resolve(request);

// 	// Set CORS headers to accept all origins
// 	response.headers.set('Access-Control-Allow-Origin', '*');
// 	response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
// 	response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

// 	// Check for preflight request
// 	if (request.method === 'OPTIONS') {
// 		return new Response('', {
// 			status: 204,
// 			headers: response.headers
// 		});
// 	}

// 	return response;
// }
