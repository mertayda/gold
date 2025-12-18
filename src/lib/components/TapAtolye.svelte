<script lang="ts">
	const processSteps = [
		{ title: 'Kesif oturumu', copy: 'Moodboard, etkinlik ve beklenen duygu ayni dosyada toplanir.' },
		{ title: 'Maketa + XR', copy: 'Mum model ve XR baglantisi ayni gun aliciya gonderilir.' },
		{ title: 'Ates ve montaj', copy: 'Metal dokum, tas dizimi ve sesli notlar arsive kaydolur.' },
		{ title: 'Teslim ve bakim', copy: 'QR sertifika, beyaz eldiven kargo ve bakim planlari tamamlanir.' }
	];

	const atelierTiles = [
		{
			title: 'Analog nefes',
			copy: 'Karakoy bankalar caddesindeki vault oda metal sesleri ve film kayitlariyla yasiyor.'
		},
		{ title: 'Patina lab', copy: 'Oksit, balmumu ve micro kum banyolari her seri icin numaralandirilir.' },
		{ title: 'Rituel kaydi', copy: 'Ses, video ve notlar musterinin dijital panelinde saklanir.' }
	];

	const ritualLog = [
		{ title: 'XR kaydi', copy: 'Headset baglantisi ile tum prova anlari 4K olarak arsivlenir.' },
		{ title: 'Ses izleri', copy: 'Atesleme ve montajdan gelen sesler teslim dosyasina eklenir.' },
		{ title: 'Portal journal', copy: 'Teslimden 48 saat sonra dijital portal yeni notlarla guncellenir.' }
	];

	const tabs = [
		{
			id: 'ritim',
			label: 'Surec',
			kicker: 'Atolye ritmi',
			title: 'Analog nefes + dijital iz.',
			copy:
				'Gumus bankalarinin vault odasinda dogan atolyede analog eskizler, XR baglari ve lojistik planlar ayni masada ilerler. Rituel boyunca musteriler seffaf kaydi izler.',
			type: 'steps'
		},
		{
			id: 'mekan',
			label: 'Mekan',
			kicker: 'Vault atmosferi',
			title: 'Karakoyun metal nefesi.',
			copy:
				'Atolye odasi eski kasa duvarlari, gunesi filtreleyen camlar ve gumus sesiyle nefes alir. Her alan, koleksiyon sahibinin hikayesini orada hissedebilmesi icin ayarlanir.',
			type: 'tiles'
		},
		{
			id: 'kayit',
			label: 'Kayit',
			kicker: 'Tap arsivi',
			title: 'Tap Atolye loglari.',
			copy:
				'Teslim senaryosunun her ani kayda girer. XR baglantisi, ses izleri ve portal guncellemeleri musterinin arsivine akar.',
			type: 'log'
		}
	];

	let activeTab = tabs[0].id;

	const setTab = (id: string) => {
		activeTab = id;
	};
</script>

<section id="atelier" class="tap-shell py-20">
	<div class="mx-auto max-w-6xl px-4 lg:px-6">
		<div class="tap-shell-inner">
			<div class="tap-tabs" role="tablist" aria-label="Tap Atolye tabs">
				{#each tabs as tab}
					<button
						class={`tap-tab ${activeTab === tab.id ? 'active' : ''}`}
						type="button"
						role="tab"
						aria-selected={activeTab === tab.id}
						on:click={() => setTab(tab.id)}
					>
						{tab.label}
					</button>
				{/each}
			</div>
			{#each tabs as tab}
				{#if activeTab === tab.id}
					<div class="tap-grid">
						<div class="tap-left">
							<p class="tap-eyebrow">{tab.kicker}</p>
							<h2>{tab.title}</h2>
							<p class="tap-copy">{tab.copy}</p>
							{#if tab.type === 'steps'}
								<div class="tap-list">
									{#each processSteps as step, index}
										<div class="tap-list-card">
											<div class="tap-list-head">
												<span>0{index + 1}</span>
												<h3>{step.title}</h3>
											</div>
											<p>{step.copy}</p>
										</div>
									{/each}
								</div>
							{:else if tab.type === 'tiles'}
								<div class="tap-list">
									{#each atelierTiles as tile}
										<div class="tap-note">
											<p class="tap-note-title">{tile.title}</p>
											<p>{tile.copy}</p>
										</div>
									{/each}
								</div>
							{:else}
								<div class="tap-list">
									{#each ritualLog as entry}
										<div class="tap-note">
											<p class="tap-note-title">{entry.title}</p>
											<p>{entry.copy}</p>
										</div>
									{/each}
								</div>
							{/if}
						</div>
						<div class="tap-right">
							<div class="tap-panel">
								<p class="tap-note-title">Tap protokol</p>
								<ul>
									<li>Analog eskiz dosyasi</li>
									<li>XR baglanti logu</li>
									<li>Sigortali kurye kaydi</li>
								</ul>
							</div>
							<div class="tap-panel">
								<p class="tap-note-title">Guncel status</p>
								<div class="tap-status">
									<div>
										<span>Maketa</span>
										<strong>72 saat</strong>
									</div>
									<div>
										<span>XR review</span>
										<strong>Hersey onayli</strong>
									</div>
									<div>
										<span>Teslim plani</span>
										<strong>14 gun</strong>
									</div>
								</div>
							</div>
						</div>
					</div>
				{/if}
			{/each}
		</div>
	</div>
</section>
