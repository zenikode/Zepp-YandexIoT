import * as hmUI from '@zos/ui'
import { DEVICE_WIDTH } from "../utils/config/device"
import { push } from '@zos/router'

const { messageBuilder, localStorage, logger } = getApp()._options.globalData

Page({
	build() {
		var data = localStorage.getItem('data');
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
			text: 'УСТРОЙСТВА'
		})
		var pos = 128;
		jsonRpc.devices.forEach(element => {
			hmUI.createWidget(hmUI.widget.BUTTON, {
				x: 50,
				y: pos,
				w: DEVICE_WIDTH - 100,
				h: 72,
				color: 0xffffff,
				radius: 12,
				normal_color: 0xB535F6,
				press_color: 0x752AF5,
				text_size: (28),
				text: element.name,
				click_func: (btn) => {
					push({ 
						url: 'pages/device_page',
						params: {
							id: element.id,
						  }
					})
				}
			})
			pos += 96;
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