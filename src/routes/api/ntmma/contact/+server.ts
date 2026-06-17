import { supabase } from '$lib/supabase.js';

export const POST = async ({ request }) => {
	const formData = await request.formData();
	const email = formData.get('email');

	await supabase.from('ntmma_emails').insert({
		email
	});

	return new Response(null, {
		status: 303,
		headers: {
			Location: `http://localhost:4321/thanks`
		}
	});
};
