import { json } from '@sveltejs/kit';
import { gptFunction } from '../gptFunction.js';

export const POST = async ({ request }) => {
	const data = await request.json();

	const choice = await gptFunction(data.image);
	console.log('CHOICE : ', choice.message.tool_calls);
	let newComicData = {};

	if (choice.finish_reason === 'tool_calls') {
		newComicData = choice.message.tool_calls[0].function.arguments;
	}

	return json(newComicData);
};
