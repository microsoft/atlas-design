export function initCopyEndpoint(): void {
	for (const container of document.querySelectorAll('[data-copy-endpoint]')) {
		const endpoint = container.querySelector('code');
		const button = container.querySelector('button');
		const status = container.querySelector('[role="status"]');
		if (!endpoint?.textContent || !button || !status) {
			throw new Error('Expected an endpoint, copy button, and status region');
		}
		if (!navigator.clipboard?.writeText) {
			continue;
		}

		const url = endpoint.textContent;
		button.hidden = false;
		button.addEventListener('click', () => {
			navigator.clipboard.writeText(url).then(
				() => {
					status.textContent = 'Endpoint copied.';
				},
				() => {
					status.textContent = 'Could not copy. Select and copy the endpoint manually.';
				}
			);
		});
	}
}
