import { getArticles, type Article, updateArticle, createArticle } from '$lib/models/Article';

const ArticleStore = async () => {
	let articles = $state<Article[]>();
	articles = await getArticles();

	return {
		get articles() {
			return articles;
		},
		createArticle(keyword: string) {
			// articles!.push(newArticle);
			createArticle(keyword);
		}
	};
};

export const articleStore = await ArticleStore();
