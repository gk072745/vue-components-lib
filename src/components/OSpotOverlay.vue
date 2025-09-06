<template>
	<div class="spotlight-overlay-wrapper" v-show="showFloatingInstructionBar" @click="resetInstructionBarConfig">
		<div ref="highlightAreaRef" class="highlight-area" :class="{ 'clip-path-animating': isClipPathAnimating }" :style="highlightArea">
			<div class="highlight-area-border" :style="highlightAreaBorderStyles"></div>
		</div>
		<section  tabindex="-1" class="floating-instruction-wrapper" :class="{'allow-background-interaction': barConfig.allowInteractionWithOtherElements}" :style="{...clipPathArea}" @blur="handleBlur">
			<!-- :style="{'background': clipPathArea}" -->
			<div
				ref="floatingInstructionBar"
				class="pointer-icon-wrapper arrow-svg"
				:class="{
					'top-center': arrowPosition === 'top',
					'top-left': arrowPosition === 'topLeft',
					'top-right': arrowPosition === 'topRight',
					'top-extreme-right': arrowPosition === 'topExtremeRight',
					'top-extreme-left': arrowPosition === 'topExtremeLeft',
					'right-center': arrowPosition.startsWith('right'),
					'left-center': arrowPosition.startsWith('left'),
					'bottom-center': arrowPosition === 'bottom',
					'bottom-left': arrowPosition === 'bottomLeft',
					'bottom-right': arrowPosition === 'bottomRight',
					'bottom-extreme-right': arrowPosition === 'bottomExtremeRight',
					'bottom-extreme-left': arrowPosition === 'bottomExtremeLeft',
					'animating': isAnimating,
					'arrow-position-changed': arrowPosition !== previousArrowPosition
				}"
				:style="{ 
					...positionProperty,
					transition: isAnimating ? `all ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1)` : 'none'
				}"
				@click.stop
			>
				<div class="instruction-bar-wrapper">
					<svg
						v-if="!barConfig.hideArrowIcon"
						class="straight-pointer"
						width="6"
						height="36"
						viewBox="0 0 6 36"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M3 0.333333C1.52724 0.333333 0.333333 1.52724 0.333333 3C0.333333 4.47276 1.52724 5.66667 3 5.66667C4.47276 5.66667 5.66667 4.47276 5.66667 3C5.66667 1.52724 4.47276 0.333333 3 0.333333ZM2.5 3L2.5 36L3.5 36L3.5 3L2.5 3Z"
							fill="#0E0E0E"
						/>
					</svg>
	
					<svg
						v-if="!barConfig.hideArrowIcon"
						class="turned-pointer"
						width="17"
						height="26"
						viewBox="0 0 17 26"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M0.833333 3C0.833333 4.47276 2.02724 5.66667 3.5 5.66667C4.97276 5.66667 6.16667 4.47276 6.16667 3C6.16667 1.52724 4.97276 0.333335 3.5 0.333334C2.02724 0.333334 0.833333 1.52724 0.833333 3ZM15 3L15 3.5L15 3ZM16 4L15.5 4L16 4ZM3.5 3.5L15 3.5L15 2.5L3.5 2.5L3.5 3.5ZM15.5 4L15.5 25.5L16.5 25.5L16.5 4L15.5 4ZM15 3.5C15.2761 3.5 15.5 3.72386 15.5 4L16.5 4C16.5 3.17157 15.8284 2.5 15 2.5L15 3.5Z"
							fill="#0E0E0E"
						/>
					</svg>
					<div class="instruction-bar">
						<div class="content-wrapper">
							<div v-if="barConfig.title" class="message">{{ barConfig.title }}</div>
							<div v-if="barConfig.button" class="cta-button" @click="barConfig.button.callback(barConfig)">{{ barConfig.button.label }}</div>
						</div>
						<div class="close-icon" @click="onCloseButtonClick">
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
								<rect width="20" height="20" rx="3" fill="#F1F2F3"/>
								<path d="M13.3346 13.3346L10.0013 10.0013M10.0013 10.0013L6.66797 6.66797M10.0013 10.0013L13.3347 6.66797M10.0013 10.0013L6.66797 13.3347" stroke="#3A393A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
							</svg>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>

<script setup>
import { computed, watch, onMounted, nextTick, ref } from 'vue'
import useSpotlightOverlay from '../composables/useSpotlightOverlay'
// import { useRemIndicator } from '../composables/remIndicatorComposable'

// Use the spotlight overlay composable
const {
	positionX,
	positionY,
	previousPositionX,
	previousPositionY,
	arrowPosition,
	previousArrowPosition,
	showFloatingInstructionBar,
	barConfig,
	highlightX,
	highlightY,
	clipPathX,
	clipPathY,
	clipPathHeight,
	clipPathWidth,
	highlightAreaBorderStyles,
	isAnimating,
	animationDuration,
	resetInstructionBarConfig
} = useSpotlightOverlay()

// const { remToPixel, convertPixelsToRem } = useRemIndicator()
const remIndicator = ref(null)
const remToPixel = ref(16)

const convertRemToPixels = (rem) => {
  return rem * remToPixel.value
}

const convertPixelsToRem = (pixels) => {
  return pixels / remToPixel.value
}

// Template refs
const floatingInstructionBar = ref(null)
const highlightAreaRef = ref(null)

// Animation state
const isClipPathAnimating = ref(false)


// Watch for arrow position changes
watch(arrowPosition, (newPosition, oldPosition) => {
	if (showFloatingInstructionBar.value && newPosition !== oldPosition) {
		// Arrow position changed, smooth transition will be handled by CSS
		nextTick(() => {
			focusBar()
		})
	}
})

// Watch for clip path changes to trigger close-in animation
watch([clipPathX, clipPathY, clipPathWidth, clipPathHeight], ([newX, newY, newWidth, newHeight], [oldX, oldY, oldWidth, oldHeight]) => {
	if (showFloatingInstructionBar.value && 
		(oldX !== 0 || oldY !== 0 || oldWidth !== 0 || oldHeight !== 0) && 
		(newX !== oldX || newY !== oldY || newWidth !== oldWidth || newHeight !== newHeight)) {
		// Clip path changed, trigger close-in animation
		triggerClipPathAnimation()
	}
})



// Computed properties
const positionProperty = computed(() => {
	const remSize = remToPixel.value
	const minX = 0* remSize
	const minY = 0 * remSize
	let positionXValue = (Math.max(minX, positionX.value)) + "px"
	let positionYValue = Math.max(minY, positionY.value) + "px"
	
	if (barConfig.value.allowExtremeLeft) {
		positionXValue = Math.max(20, positionX.value) + "px"
	}
	
	if (arrowPosition.value === "left") {
		return {
			left: `calc(${positionXValue} + 16px)`,
			top: `calc(${positionYValue})`,
			transform: "translate(100%, -50%)",
		}
	} else if (arrowPosition.value === "top") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} + 16px)`,
			transform: "translate(-50%, 0)",
		}
	} else if (arrowPosition.value === "topRight") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} + 16px)`,
			transform: "translate(-50%, 0)",
		}
	} else if (arrowPosition.value === "topExtremeRight") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} + 16px)`,
			transform: "translate(-50%, 0)",
		}
	} else if (arrowPosition.value === "topLeft") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} + 16px)`,
			transform: "translate(-50%, 0)",
		}
	} else if (arrowPosition.value === "topExtremeLeft") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} + 16px)`,
			transform: "translate(-50%, 0)",
		}
	} else if (arrowPosition.value === "right") {
		return {
			left: `calc(${positionXValue} - 16px)`,
			top: `calc(${positionYValue})`,
			transform: "translate(-200%, -50%)",
		}
	} else if (arrowPosition.value === "bottom") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} - 24px)`,
			transform: "translate(-50%, -50%)",
		}
	} else if (arrowPosition.value === "bottomRight") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} - 24px)`,
			transform: "translate(-50%, -50%)",
		}
	} else if (arrowPosition.value === "bottomExtremeRight") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} - 16px)`,
			transform: "translate(-50%, -50%)",
		}
	} else if (arrowPosition.value === "bottomLeft") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} - 24px)`,
			transform: "translate(-50%, -50%)",
		}
	} else if (arrowPosition.value === "bottomExtremeLeft") {
		return {
			left: `calc(${positionXValue})`,
			top: `calc(${positionYValue} - 16px)`,
			transform: "translate(-50%, -50%)",
		}
	}
	
	return {
		left: `calc(${positionXValue})`,
		top: `calc(${positionYValue})`,
	}
})

const highlightArea = computed(() => {
	return {
		left: `${clipPathX.value}px`,
		top: `${clipPathY.value}px`,
		width: `${clipPathWidth.value}px`,
		height: `${clipPathHeight.value}px`,
		// transform: 'translate(-50%, -50%)',
	}
})

const clipPathArea = computed(() => {
	if (barConfig.value.allowInteractionWithOtherElements) {
		return {}
	}

	const rectTop = (clipPathY.value / window.innerHeight) * 100
	const rectBottom = ((clipPathY.value + clipPathHeight.value) / window.innerHeight) * 100
	const rectLeft = (clipPathX.value / window.innerWidth) * 100
	const rectRight = ((clipPathX.value + clipPathWidth.value) / window.innerWidth) * 100

	return {
		"clip-path": `polygon(
			0% 0%, 
			0% 100%, 
			${rectLeft}% 100%, 
			${rectLeft}% ${rectTop}%, 
			${rectRight}% ${rectTop}%, 
			${rectRight}% ${rectBottom}%, 
			${rectLeft}% ${rectBottom}%, 
			${rectLeft}% 100%, 
			100% 100%, 
			100% 0%
		)`
	}
})

// Methods
const calculatePosition = () => {
	const element = document.getElementById(barConfig.value.elementId)
	if (!element) return

	const rect = element.getBoundingClientRect()
	const remSize = remToPixel.value
	const minX = 0 * remSize
	const minY = 0 * remSize
	const gap = remSize

	// Ensure minimum gaps
	positionX.value = Math.max(minX, rect.left + gap)
	positionY.value = Math.max(minY, rect.top + gap)
}

const onCloseButtonClick = () => {
	if (barConfig.value.closeButtonCallBack) {
		barConfig.value.closeButtonCallBack()
	}
	resetInstructionBarConfig()
}

const onClickHighlight = () => {
	if (barConfig.value.button && barConfig.value.button.callback) {
		barConfig.value.button.callback(barConfig.value)
	}
}

const handleBlur = ({ relatedTarget }) => {
	let bar = floatingInstructionBar.value
	if (bar && (bar.contains(relatedTarget) || bar.isEqualNode(relatedTarget))) {
		return
	}
	
	if (barConfig.value.onBlur) {
		barConfig.value.onBlur(barConfig.value)
		resetInstructionBarConfig()
	}
}



const focusBar = () => {
	nextTick(() => {
		// const activeElement = document.activeElement
		// if (activeElement && activeElement !== floatingInstructionBar.value) {
		// 	activeElement.blur()
		// }

		// Focus the popup
		const popup = floatingInstructionBar.value
		if (popup) {
			popup.focus()
		}
	})
}

const triggerClipPathAnimation = () => {
	if (!highlightAreaRef.value) return
	
	// Start animation
	isClipPathAnimating.value = true
	
	// Reset animation after duration
	setTimeout(() => {
		isClipPathAnimating.value = false
	}, 600) // 600ms animation duration
}

// Lifecycle hooks
onMounted(() => {
	calculatePosition()
})
</script>

<style lang="scss" scoped>
* {
	box-sizing: border-box;
}
.spotlight-overlay-wrapper {
	pointer-events: none;
	box-sizing: border-box;
	position: fixed;
	width: 100%;
	height: 100%;
	top: 0px;
	bottom: 0px;
	left: 0px;
	right: 0px;
	.highlight-area {
		width: 0;
		height: 0;
		pointer-events: none;
		// overflow: hidden;
		display: flex;
		justify-content: center;
		align-items: center;
		background: transparent;
		border: none;
		background: transparent;
		position: absolute;
		transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
		
		&.clip-path-animating {
			animation: closeInAnimation 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
		}
		
		.highlight-area-border {
			display: flex;
			border: 9999px solid rgba(35, 33, 33, 0.7);
			width: 100%;
			height: 100%;
			min-width: 100%;
			min-height: 100%;
			box-sizing: content-box;
			background: transparent;
			transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
			// box-shadow: 10000px 10000px 10000px 10000px rgba(35, 33, 33, 0.7);
			
		}
	}
}
.floating-instruction-wrapper {
	pointer-events: all;
	box-sizing: border-box;
	position: fixed;
	
	// background: rgba(35, 33, 33, 0.7);
	width: 100%;
	height: 100%;
	top: 0px;
	bottom: 0px;
	left: 0px;
	right: 0px;
	
}



.instruction-bar {
	pointer-events: all;
	// border-radius: 4px;
	// background: linear-gradient(90deg, #2b2929 0%, #454444 100%);
	// box-shadow: 2px 0px 0px 0px #ff6813 inset,
	// 	0px 6px 24px 0px rgba(0, 0, 0, 0.4);
	display: grid;
	grid-template-columns: 1fr max-content;
	align-items: center;
	gap: 0.5rem;
	padding: 0.6875rem 0.5rem 0.625rem 0.75rem;
	border-radius: 8px;
	border: 1px solid gray;
	background: #ffffff;
	box-shadow: 3px 0px 0px 0px orange inset, 0px 6px 12px 0px rgba(0, 0, 0, 0.25);
	width: 18rem;
	
	// Smooth transitions for content changes
	transition: opacity 0.2s ease-in-out;
	.content-wrapper {
		display: grid;
		width: 100%;
		align-items: center;
		grid-template-columns: 1fr max-content;
		gap: 0.125rem;
		
		.message {
			font-size: .75rem;
			font-weight: 600;
			// min-width: 9rem;
			color: black;
		}
		.cta-button {
			display: flex;
			padding: .5rem .625rem;
			justify-content: center;
			align-items: center;
			gap: .625rem;
			border-radius: 3px;
			background: linear-gradient(90deg, rgba(255, 89, 0, 0.755) 0%, rgb(255, 140, 0) 100%);
			color: #fefefe;
			font-size: .6875rem;
			font-weight: 600;
			cursor: pointer;
			box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.30);
			
		}
	}
	.close-icon {
		display: flex;
		justify-content: center;
		align-items: center;
		width: 1rem;
		height: 1rem;
		cursor: pointer;
		
		svg {
			width: 1rem !important;
			height: 1rem !important;
		}
	}
}
.pointer-icon-wrapper {
	position: absolute;
	
	&.animating {
		will-change: transform, left, top;
	}
	
	&.arrow-position-changed {
		.instruction-bar {
			transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		}
		
		.straight-pointer,
		.turned-pointer {
			transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		}
	}
	
	.instruction-bar-wrapper {
		position: relative;
		.instruction-bar {
			position: absolute;
		}
	}
	&.arrow-svg {
		&.top-center {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 100%;
				transform: translateX(-50%) translateY(0%);
			}
		}
		&.top-right {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 100%;
				transform: translateX(calc(20px - 100%)) translateY(0%);
			}
		}
		&.top-extreme-right {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 100%;
				transform: translateX(calc(10px - 100%)) translateY(0%);
			}
			svg {
				transform: rotateY(180deg);
			}
		}
		&.top-left {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 100%;
				transform: translateX(-20px) translateY(0%);
			}
		}
		&.top-extreme-left {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 100%;
				transform: translateX(-10px) translateY(0%);
			}
			// svg {
			// 	transform: rotateY(180deg);
			// }
		}

		&.left-center {
			.instruction-bar, .celebration-gif-wrapper {
				left: 100%;
				top: 50%;
				transform: translateX(0%) translateY(-50%);
			}
			svg {
				transform: rotate(-90deg);
			}
		}

		&.right-center {
			.instruction-bar, .celebration-gif-wrapper {
				left: 0;
				top: 50%;
				transform: translateX(-100%) translateY(-50%);
			}
			svg {
				transform: rotate(90deg);
			}
		}

		&.bottom-center {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 0%;
				transform: translateX(-50%) translateY(-100%);
			}
			svg {
				transform: rotate(180deg);
			}
		}

		&.bottom-left {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 0%;
				transform: translateX(-20px) translateY(-100%);
			}
			svg {
				transform: rotate(180deg);
			}
		}
		&.bottom-extreme-left {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 0%;
				transform: translateX(-10px) translateY(-100%);
			}
			svg {
				transform: rotateX(180deg);
			}
		}

		&.bottom-right {
			.instruction-bar, .celebration-gif-wrapper {
				left: 50%;
				top: 0%;
				transform: translateX(calc(20px - 100%)) translateY(-100%);
			}
			svg {
				transform: rotate(180deg);
			}
		}
		&.bottom-extreme-right {
			.instruction-bar, .celebration-gif-wrapper {
				left: 0%;
				top: 0%;
				transform: translateX(calc(10px - 100%)) translateY(-100%);
			}
			svg {
				transform: rotate(180deg);
			}
		}
	}
	.straight-pointer {
		display: flex;
	}
	.turned-pointer {
		display: none;
	}
	&.top-extreme-right,
	&.top-extreme-left,
	&.bottom-extreme-right,
	&.bottom-extreme-left {
		.straight-pointer {
			display: none;
		}
		.turned-pointer {
			display: flex;
		}
	}
}



@keyframes float {
  0%, 100% {
    transform: translateY(-20px); /* Starting and ending at the same position */
  }
  50% {
    transform: translateY(-10px); /* Move up by 10px */
  }
}

@keyframes closeInAnimation {
  0% {
    transform: scale(2);
    opacity: 1;
  }
  50% {
    transform: scale(1.5);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.bobbing-element {
  display: inline-block; /* Ensure the element takes up only its content size */
  animation: float 2s infinite ease-in-out; /* 2-second animation that repeats infinitely */
}
.celebration-gif-wrapper {
	width: 13.5rem;
	height: 12.5rem;
	position: absolute;
}
.allow-background-interaction {
	pointer-events: none !important;
	background: transparent !important;
}

// Animation keyframes for smooth movement
@keyframes slideIn {
	from {
		opacity: 0;
		transform: translateY(-10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

@keyframes fadeIn {
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
}

// Apply smooth entrance animation
.pointer-icon-wrapper {
	animation: slideIn 0.3s ease-out;
	
	.instruction-bar {
		animation: fadeIn 0.2s ease-out;
	}
}

// Enhanced transition for position changes
.pointer-icon-wrapper.animating {
	transform-origin: center;
	
	.instruction-bar {
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}
}

</style>

