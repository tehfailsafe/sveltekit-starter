<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/ui/button/button.svelte';
	export let loading = false;
	export let result: any = null;
	export let imageBase64: any;

	const onChange = (e: InputEvent) => {
		const input = e.target as HTMLInputElement;
		const file = input.files[0];

		const reader = new FileReader();
		reader.readAsDataURL(file);

		reader.onload = async ({ target }) => {
			imageBase64 = target?.result;
		};
	};

	const handleSubmit = async (event: SubmitEvent) => {
		loading = true;

		const response = await fetch('/add-comics/api', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				image: imageBase64
			})
		});
		const resopnseJson = await response.json();
		result = JSON.parse(resopnseJson);
		console.log(result);

		loading = false;
	};
</script>

<div class="container">
	<form method="POST" enctype="multipart/form-data" on:submit|preventDefault={handleSubmit}>
		<input type="file" name="image" on:change={onChange} />
		<Button type="submit">Process</Button>
	</form>

	<form class="flex gap-2">
		<img src={imageBase64} class="w-40" alt="Comic Cover" />
		<div class="flex flex-col gap-2">
			{#if loading}
				<input type="text" value="Loading Title" name="title" disabled />
				<input type="text" value="Loading Issue" name="issue" disabled />
				<input type="text" value="Loading Publisher" name="publisher" disabled />
				<input type="text" value="Loading Notes" name="notes" disabled />
			{:else if result}
				<input type="text" value={result.title} name="title" />
				<input type="text" value={result.issue} name="issue" disabled />
				<input type="text" value={result.publisher} name="publisher" disabled />
				<input type="text" value={result.notes} name="notes" disabled />
			{:else}
				<input type="text" value="Title" name="title" />
				<input type="text" value="Issue" name="issue" />
				<input type="text" value="Publisher" name="publisher" />
				<input type="text" value="Notes" name="notes" />
			{/if}
			<Button type="submit">Save</Button>
		</div>
	</form>
</div>
