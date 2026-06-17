<script>
	import Button from '$lib/components/ui/button/button.svelte';
	import { count, increment } from '$lib/stores/store';
</script>

<div class="w-2/3 mx-auto">
	<div
		class="flex flex-col items-center p-12 border border-gray-200 rounded-sm dark:border-gray-800"
	>
		<h1 class="text-4xl font-bold">ComicLister v0.1</h1>
		<div class="text-base">Manage your comics with AI</div>

		<Button href="add-comics">Get Started</Button>
	</div>
</div>
