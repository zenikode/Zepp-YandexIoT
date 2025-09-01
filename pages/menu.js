import * as hmUI from '@zos/ui'
import { DEVICE_WIDTH } from "../utils/config/device"
import { push } from '@zos/router'
import { onDigitalCrown,offDigitalCrown } from '@zos/interaction'
import { Vibrator, VIBRATOR_SCENE_SHORT_STRONG } from '@zos/sensor'

const vibrator = new Vibrator()

const { logger } = getApp()._options.globalData

var angle = 0;
var tick = 0;
var step = 20;
var settings = null;
var settings1 = null;
var settings2 = null;
Page({
	build() {
        hmUI.createWidget(hmUI.widget.IMG, {
            src: "icon.png",
            x: 176,
            y: 8,
        });
		var pos = 144;
		hmUI.createWidget(hmUI.widget.BUTTON, {
			x: 64,
			y: pos,
			w: DEVICE_WIDTH - 128,
			h: 96,
			color: 0xffffff,
			radius: 48,
			normal_color: 0xB535F6,
			press_color: 0x752AF5,
			text_size: 36,
			text: "СЦЕНАРИИ",
			click_func: (btn) => {
                push({ url: 'pages/scenarios' })
			}
		})
		pos += 100;
		hmUI.createWidget(hmUI.widget.BUTTON, {
			x: 64,
			y: pos,
			w: DEVICE_WIDTH - 128,
			h: 96,
			color: 0xffffff,
			radius: 48,
			normal_color: 0xB535F6,
			press_color: 0x752AF5,
			text_size: 36,
			text: "УСТРОЙСТВА",
			click_func: (btn) => {				
                push({ url: 'pages/devices' })
			}
		})

		
		settings = hmUI.createWidget(hmUI.widget.IMG, {
			x: 208,
			y: 375,
			w: 64,
			h: 64,
			center_x: 32,
			center_y: 32,
			angle: 0,
			src: 'settings.png',
		})

		settings1 = hmUI.createWidget(hmUI.widget.IMG, {
			x: 252,
			y: 350,
			w: 64,
			h: 64,
			center_x: 32,
			center_y: 32,
			angle: 30,
			src: 'settings.png',
		})		
		
		settings2 = hmUI.createWidget(hmUI.widget.IMG, {
			x: 164,
			y: 350,
			w: 64,
			h: 64,
			center_x: 32,
			center_y: 32,
			angle: 30,
			src: 'settings.png',
		})		
		
		settings.addEventListener(hmUI.event.CLICK_DOWN, (info) => {
			push({ url: 'pages/settings' })
		});
	},
	onInit() {
		onDigitalCrown({ callback: (key, degree) => {
			angle += degree
			tick += degree
			if (tick>step*2) {
				tick -= step*2;
				vibrator.stop()
				vibrator.setMode(VIBRATOR_SCENE_SHORT_STRONG)
				vibrator.start()
	
			}
			if (tick<-step){
				tick += step;
				vibrator.stop()
				vibrator.setMode(VIBRATOR_SCENE_SHORT_STRONG)
				vibrator.start()
			}
	
			settings.setProperty(hmUI.prop.MORE, {
				angle: angle
			})
			settings1.setProperty(hmUI.prop.MORE, {
				angle: 30-angle
			})
			settings2.setProperty(hmUI.prop.MORE, {
				angle: 30-angle
			})
		} })
		logger.debug("page onInit invoked");
	},
	onDestroy() {
		offDigitalCrown()
		logger.debug("page onDestroy invoked");

	},
})