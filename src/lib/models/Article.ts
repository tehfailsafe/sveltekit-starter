import { client } from '$lib/octoml';
import { newArticleSystemPrompt } from '$lib/prompts/newArticle';
import { supabase } from '$lib/supabase';
import { openai } from '$lib/openai';

export type Article = {
	title: string;
	content: string;
};

export const getArticles = async (): Promise<Article[]> => {
	const { data, error } = await supabase.from('article_articles').select();
	if (error) {
		throw new Error(error.message);
	}
	return data as Article[];
};

export const getArticle = async (id: string): Promise<Article> => {
	const { data, error } = await supabase.from('article_articles').select().eq('id', id).single();
	if (error) {
		throw new Error(error.message);
	}
	return data as Article;
};

export const createArticle = async (keyword: string): Promise<Article> => {
	console.log('Creating article for keyword:', keyword);

	const completion = await openai.chat.completions.create({
		messages: [
			{ role: 'system', content: newArticleSystemPrompt },
			{ role: 'user', content: `keyword: ${keyword}` }
		],
		temperature: 0.5,
		model: 'gpt-3.5-turbo-0125',
		max_tokens: 1000
	});
	console.log(completion.choices[0]);

	// const response = await client.chat.completions.create({
	// 	messages: [
	// 		{ role: 'system', content: newArticleSystemPrompt },
	// 		{ role: 'user', content: `keyword: ${keyword}` }
	// 	],
	// 	model: 'nous-hermes-2-mixtral-8x7b-dpo',
	// 	prompt: 'Hello world!',
	// 	max_tokens: 3000,
	// 	presence_penalty: 0,
	// 	temperature: 0.1,
	// 	top_p: 0.9
	// });
	// console.log(response);

	// const { data, error } = await supabase.from('article_articles').upsert(article).select().single();
	// if (error) {
	// 	throw new Error(error.message);
	// }
	// return data as Article;
};

export const updateArticle = async (article: Article): Promise<Article> => {
	const { data, error } = await supabase.from('article_articles').upsert(article).select().single();
	if (error) {
		throw new Error(error.message);
	}
	return data as Article;
};
