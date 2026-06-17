<script>
	import Button from '$lib/components/ui/button/button.svelte';
	import * as Card from '$lib/components/ui/card';
	import Input from '$lib/components/ui/input/input.svelte';
	import { createArticle } from '$lib/models/Article';
	import { articleStore } from '$lib/stores/ArticleStore.svelte';
	import Search from 'svelte-material-icons/Magnify.svelte';

	const articles = articleStore.articles;
	let keyword = $state('');

	const handleSubmit = async (event) => {
		event.preventDefault();
		const article = await createArticle(keyword);
		keyword = '';
	};
</script>

<div class="container">
	<h1>Article Builder</h1>
	<p>The platform for building AI Agents dedicated to content generation</p>

	<form on:submit={handleSubmit} class="flex gap-4">
		<Input
			type="text"
			bind:value={keyword}
			placeholder="Enter a keyword to generate a new article"
		/>
		<Button type="submit" disabled={keyword === ''}>Create Article</Button>
	</form>

	<div class="mt-12 space-y-4">
		<div class="flex items-center gap-2 px-4 py-2 border rounded-sm border-secondary">
			<Search class="w-6 h-6 text-foreground" />
			<input
				type="text"
				class="flex w-full h-10 py-3 text-sm bg-transparent rounded-md outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
				placeholder="Search articles"
			/>
		</div>
		<div class="grid gap-4">
			{#each articles as article}
				<Card.Root>
					<Card.Header>
						<h2>{article.title}</h2>
					</Card.Header>
					<Card.Content>
						<p>{article.content}</p>
					</Card.Content>
				</Card.Root>
			{/each}
		</div>
	</div>
</div>
