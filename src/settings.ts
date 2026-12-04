import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type BasesTransposeTablePlugin from './main';
import { helloSettingItems } from './hello/settings';

export class BasesTransposeTableSettingTab extends PluginSettingTab {
	plugin: BasesTransposeTablePlugin;
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], plugin: BasesTransposeTablePlugin) { super(app, plugin); this.plugin = plugin; }
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Pro catalog value',
				visible: () => !this.plugin.pro || proNoticeKind(this.plugin.pro) === 'pitch',
				render: (setting: Setting) => {
					setting.settingEl.empty();
					renderProValueCard(setting.settingEl, {
						pluginId: 'bases-transpose-table',
						surface: 'settings',
						detail: PRO_UI.proSummary,
						proFeatures: [
							'Bulk-edit a shared text, number, or checkbox property across all visible notes in one dialog',
							'Mark rows as Equal or Different and save up to 50 named comparison sets per view',
							'Export any transposed comparison table to a clean Markdown note snapshot',
						],
					});
				},
			},
			{ name: 'Comparison view', desc: 'Choose Transpose in a base. Use the Bases properties menu for row order, and its filters and sort menu for note selection and order. The view shows up to five notes.' },
			...(this.plugin.pro ? sponsorsSettingItems(this.plugin.pro, PRO_UI) : []),
		];
	}
}
