import * as hmUI from '@zos/ui'
import { DEVICE_WIDTH } from "../utils/config/device"
import { replace } from '@zos/router'

const { logger, localStorage } = getApp()._options.globalData

Page({
	build() {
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
			text: 'НАСТРОЙКИ'
		})
		var pos = 128;
		pos += 128;
		hmUI.createWidget(hmUI.widget.BUTTON, {
			x: 50,
			y: 128,
			w: DEVICE_WIDTH - 100,
			h: 128,
			color: 0xffffff,
			radius: 12,
			normal_color: 0xB535F6,
			press_color: 0x752AF5,
			text_size: 36,
			text: "ОБНОВИТЬ",
			click_func: (btn) => {		
				replace({ url: 'pages/splash' })
				getApp()._options.refreshData();
			}
		})

		hmUI.createWidget(hmUI.widget.BUTTON, {
			x: 150,
			y: 300,
			w: DEVICE_WIDTH - 300,
			h: 64,
			color: 0xffffff,
			radius: 12,
			normal_color: 0xB535F6,
			press_color: 0x752AF5,
			text_size: 24,
			text: "ВЫЙТИ",
			click_func: (btn) => {
                localStorage.clear();
                replace({ url: 'pages/splash' })
			}
		})
	},
	onInit() {
		logger.debug("page onInit invoked");
	},

	onDestroy() {
		logger.debug("page onDestroy invoked");
	},
})