import * as hmUI from '@zos/ui'
import { DEVICE_WIDTH } from "../utils/config/device"

const { messageBuilder, localStorage, logger } = getApp()._options.globalData

Page({
	build() {
		var data = localStorage.getItem('data');
        var oauth = localStorage.getItem('oauth');
		const jsonRpc = messageBuilder.buf2Json(data)
		hmUI.createWidget(hmUI.widget.TEXT, {
			x: 50,
			y: 32,
			w: DEVICE_WIDTH - 100,
			h: 64,
			color: 0xffffff,
			text_size: 36,
			align_h: hmUI.align.CENTER_H,
			align_v: hmUI.align.CENTER_V,
			text_style: hmUI.text_style.NONE,
			text: 'СЦЕНАРИИ'
		})
		var pos = 128;
		jsonRpc.scenarios.forEach(element => {
			if (element.is_active) {
				hmUI.createWidget(hmUI.widget.BUTTON, {
					x: 50,
					y: pos,
					w: DEVICE_WIDTH - 100,
					h: 72,
					color: 0xffffff,
					radius: 12,
					normal_color: 0xB535F6,
					press_color: 0x752AF5,
					text_size: 28,
					text: element.name,
					click_func: (btn) => {
						messageBuilder.request({
							method: "SCENARIO_RUN",
							id: element.id,
							oauth: oauth
						}).then(data => {						
							logger.debug(oauth);
						})
					}
				})
				pos += 96;
			}
		})
		hmUI.createWidget(hmUI.widget.TEXT, {
			x: 50,
			y: pos,
			w: DEVICE_WIDTH - 100,
			h: 64,
			color: 0xffffff,
			text_size: 36,
			align_h: hmUI.align.CENTER_H,
			align_v: hmUI.align.CENTER_V,
			text_style: hmUI.text_style.NONE,
			text: '---'
		})

	},
	onInit() {
		logger.debug("page onInit invoked");
	},

	onDestroy() {
		logger.debug("page onDestroy invoked");
	},
})