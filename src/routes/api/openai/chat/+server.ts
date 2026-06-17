import openai from '$lib/openai';
import { supabase } from '$lib/supabase';

export const POST = async ({ request }) => {
	const { prompt } = await request.json();
	console.log(prompt);

	const completion = await openai.chat.completions.create({
		model: 'gpt-3.5-turbo',
		messages: [
			{ role: 'system', content: 'you are a helpful assistant' },
			{ role: 'user', content: prompt }
		],
		max_tokens: 2000,
		temperature: 0.6
	});

	const output = completion.choices[0].message.content;
	console.log(output);
	return new Response(JSON.stringify({ message: output }), { status: 200 });
};
