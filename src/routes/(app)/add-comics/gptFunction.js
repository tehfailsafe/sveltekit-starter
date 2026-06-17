import openai from '$lib/openai';
('');
export const gptFunction = async (image) => {
	let estimatedSizeInBytes = (image.length * 6) / 8;
	let sizeInMB = estimatedSizeInBytes / 1024 / 1024;

	// const comicDetection = await openai.chat.completions.create({
	// 	model: 'gpt-4-vision-preview',
	// 	max_tokens: 300,
	// 	temperature: 0.2,
	// 	messages: [
	// 		{
	// 			role: 'system',
	// 			content:
	// 				'You are a comic book store owner, provide breif context about the comic book, including the title and issue number, and any type of story arc, crossover, first appearances, etc'
	// 		},
	// 		{
	// 			role: 'user',
	// 			content: [
	// 				{
	// 					type: 'text',
	// 					text: 'What is this comic book? Please provide the name and issue number'
	// 				},
	// 				{
	// 					type: 'image_url',
	// 					image_url: {
	// 						url: `${image}`,
	// 						detail: 'low'
	// 					}
	// 				}
	// 			]
	// 		}
	// 	]
	// });

	// const comicPrediction = comicDetection.choices[0].message;
	// console.log('COMIC PREDICTION', comicPrediction);

	const response = await openai.chat.completions.create({
		model: 'gpt-3.5-turbo-1106',
		messages: [
			{
				role: 'system',
				content:
					'You are a comic book store owner, please provide info about the comic book like publisher, issue number, and date published, as well as any additional context about the story or important character introductions'
			},
			{
				role: 'user',
				content:
					'This comic book is Amazing spider-man #300 by Todd Mcfarlane, first appearance of Venom, published in 1988'
				// content: comicPrediction.content
			}
		],
		tools: [
			{
				type: 'function',
				function: {
					name: 'get_comic_info',
					description: 'Returns a JSON compatible object with information about the comic book',
					parameters: {
						type: 'object',
						properties: {
							title: {
								type: 'string',
								description: 'The title of the comic book'
							},
							issue: {
								type: 'string',
								description: 'The issue number of the comic book'
							},
							publisher: {
								type: 'string',
								description: 'The publisher of the comic book'
							},
							publish_date: {
								type: 'string',
								description: 'The date the comic book was published'
							},
							notes: {
								type: 'string',
								description: 'The interesting notes or relevant information about the comic book'
							}
						},
						required: ['title', 'issue', 'publisher', 'publish_date', 'notes']
					}
				}
			}
		]
	});

	return response.choices[0];
};
