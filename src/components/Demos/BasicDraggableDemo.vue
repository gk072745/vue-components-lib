<script setup>
import { ref } from 'vue';
import { useData } from 'vitepress';
import BasicDraggable from '../BasicDraggable.vue';

const { isDark } = useData();

// Demo controls
const positionX = ref(1018);
const positionY = ref(423);
const dragAlongWithCursor = ref(false);
const placement = ref('bottom');

const placementOptions = [
    { value: 'bottom', label: 'Bottom' },
    { value: 'top', label: 'Top' },
    { value: 'left', label: 'Left' },
    { value: 'right', label: 'Right' },
];

const resetDemo = () => {
    positionX.value = 200;
    positionY.value = 200;
    dragAlongWithCursor.value = false;
    placement.value = 'bottom';
};

// Event handlers
const onStartDrag = () => {
    console.log('Drag started');
};

const onDragging = () => {
    console.log('Dragging...');
};

const onStopDrag = (position) => {
    console.log('Drag stopped', position);
    // Update position if needed
    if (position) {
        positionX.value = position.positionX;
        positionY.value = position.positionY;
    }
};

const setPosition = (position) => {
    console.log('Position set', position);
    if (position) {
        positionX.value = position.positionX;
        positionY.value = position.positionY;
    }
};
</script>

<template>
    <div class="basic-draggable-demo" :class="{ 'dark-mode': isDark }">
        <div class="demo-container">
            <h1>Basic Draggable Component Demo</h1>

            <!-- Control Panel -->
            <div class="control-panel">
                <h2>Customize Component</h2>

                <!-- Position X -->
                <div class="form-group">
                    <label>Position X (px)</label>
                    <input type="range" v-model.number="positionX" min="0" max="1000" step="10" class="slider" />
                    <span class="value">{{ positionX }}px</span>
                </div>

                <!-- Position Y -->
                <div class="form-group">
                    <label>Position Y (px)</label>
                    <input type="range" v-model.number="positionY" min="0" max="800" step="10" class="slider" />
                    <span class="value">{{ positionY }}px</span>
                </div>

                <!-- Placement -->
                <div class="form-group">
                    <label>Placement</label>
                    <select v-model="placement" class="select">
                        <option v-for="option in placementOptions" :key="option.value" :value="option.value">
                            {{ option.label }}
                        </option>
                    </select>
                </div>

                <!-- Drag Along With Cursor -->
                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" v-model="dragAlongWithCursor" />
                        <span>Drag Along With Cursor</span>
                    </label>
                </div>

                <button @click="resetDemo" class="reset-btn">Reset to Default</button>
            </div>

            <!-- Live Demo -->
            <!-- <div class="live-demo">
                <h2>Live Preview</h2>
                <div class="demo-preview"> -->
                    <!-- <p class="demo-instructions">
                        Click and drag the draggable card below to move it around the screen.
                    </p> -->
                    <BasicDraggable :position-x="positionX" :position-y="positionY"
                        :drag-along-with-cursor="dragAlongWithCursor" :placement="placement"
                        @on-start-drag="onStartDrag" @on-dragging="onDragging" @on-stop-drag="onStopDrag"
                        @set-position="setPosition">
                        <template #main="{ startDrag }">
                            <div class="draggable-card" @mousedown="startDrag">
                                <div class="card-header">
                                    <div class="drag-handle">⋮⋮</div>
                                    <h3>Draggable Card</h3>
                                </div>
                                <div class="card-content">
                                    <p>This is a draggable component demo.</p>
                                    <p>Drag me around by clicking and holding on the card!</p>
                                    <div class="card-info">
                                        <div class="info-item">
                                            <strong>Position X:</strong> {{ positionX }}px
                                        </div>
                                        <div class="info-item">
                                            <strong>Position Y:</strong> {{ positionY }}px
                                        </div>
                                        <div class="info-item">
                                            <strong>Placement:</strong> {{ placement }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </BasicDraggable>
                <!-- </div>
            </div> -->

        </div>
    </div>
</template>

<style lang="scss" scoped>
.basic-draggable-demo {
    padding: 2rem;
    min-height: 100vh;
    background: #f5f7fa;

    .demo-container {
        max-width: 1400px;
        margin: 0 auto;
        // display: grid;
        // grid-template-columns: 1fr 2fr;
        // gap: 2rem;
        margin-bottom: 3rem;
        align-items: stretch;

        h1 {
            grid-column: 1 / -1;
            margin: 0 0 2rem 0;
            font-size: 2rem;
            color: #333;
            text-align: left;
        }
    }

    .control-panel {
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 12px;
        border: 1px solid #e0e0e0;
        height: fit-content;

        h2 {
            margin: 0 0 1.5rem 0;
            font-size: 1.3rem;
            color: #333;
            font-weight: 600;
        }

        .form-group {
            margin-bottom: 1.5rem;

            label {
                display: block;
                margin-bottom: 0.5rem;
                font-weight: 500;
                color: #555;
                font-size: 0.9rem;

                &.checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;

                    input[type='checkbox'] {
                        width: 18px;
                        height: 18px;
                        accent-color: #667eea;
                        cursor: pointer;
                    }
                }
            }

            .value {
                display: inline-block;
                margin-left: 0.5rem;
                font-size: 0.875rem;
                color: #718096;
                font-weight: 500;
            }
        }

        .slider {
            width: 100%;
            height: 6px;
            background: #ddd;
            border-radius: 3px;
            outline: none;

            &::-webkit-slider-thumb {
                appearance: none;
                width: 18px;
                height: 18px;
                background: #667eea;
                border-radius: 50%;
                cursor: pointer;
            }

            &::-moz-range-thumb {
                width: 18px;
                height: 18px;
                background: #667eea;
                border-radius: 50%;
                border: none;
                cursor: pointer;
            }
        }

        .select {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 0.9rem;
            background: white;

            &:focus {
                outline: none;
                border-color: #667eea;
                box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
            }
        }

        .reset-btn {
            width: 100%;
            padding: 0.75rem;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 6px;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s;

            &:hover {
                background: #5a67d8;
            }
        }
    }

    .live-demo {
        h2 {
            margin: 0 0 1.5rem 0;
            font-size: 1.3rem;
            color: #333;
            font-weight: 600;
        }

        .demo-preview {
            padding: 2rem;
            background: #f8f9fa;
            border-radius: 12px;
            border: 1px solid #e0e0e0;
            min-height: 400px;
            position: relative;
            overflow: hidden;

            .demo-instructions {
                margin: 0 0 1rem 0;
                padding: 0.75rem;
                background: #e3f2fd;
                border-left: 4px solid #667eea;
                border-radius: 4px;
                color: #1976d2;
                font-size: 0.9rem;
            }
        }
    }

    .draggable-card {
        background: white;
        border-radius: 12px;
        padding: 0;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        border: 1px solid #e2e8f0;
        cursor: move;
        user-select: none;
        min-width: 400px;
        transition: box-shadow 0.2s;

        &:hover {
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 1.5rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 12px 12px 0 0;

            h3 {
                color: white;
                margin: 0;
                font-size: 1.2rem;
                font-weight: 600;
            }

            .drag-handle {
                font-size: 1.2rem;
                opacity: 0.8;
                cursor: grab;

                &:active {
                    cursor: grabbing;
                }
            }
        }

        .card-content {
            padding: 1.5rem;

            p {
                margin: 0 0 1rem 0;
                color: #555;
                line-height: 1.6;

                &:last-of-type {
                    margin-bottom: 1.5rem;
                }
            }

            .card-info {
                background: #f8f9fa;
                border-radius: 8px;
                padding: 1rem;
                border: 1px solid #e2e8f0;

                .info-item {
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    color: #666;

                    &:last-child {
                        margin-bottom: 0;
                    }

                    strong {
                        color: #333;
                        margin-right: 0.5rem;
                    }
                }
            }
        }
    }

    // Dark mode styles
    &.dark-mode {
        background: #1a202c;

        .demo-container {
            background: #1a202c;
            h1 {
                color: #e2e8f0;
            }
        }

        .control-panel {
            background: #1a202c;
            border-color: #4a5568;

            h2 {
                color: #e2e8f0;
            }

            .form-group {
                label {
                    color: #cbd5e0;

                    &.checkbox-label {
                        color: #cbd5e0;
                    }
                }

                .value {
                    color: #a0aec0;
                }
            }

            .slider {
                background: #4a5568;

                &::-webkit-slider-thumb {
                    background: #8b5cf6;
                }

                &::-moz-range-thumb {
                    background: #8b5cf6;
                }
            }

            .select {
                background: #2d3748;
                border-color: #4a5568;
                color: #e2e8f0;

                &:focus {
                    border-color: #8b5cf6;
                    box-shadow: 0 0 0 2px rgba(139, 92, 246, 0.2);
                }
            }

            .reset-btn {
                background: #8b5cf6;

                &:hover {
                    background: #7c3aed;
                }
            }
        }

        .live-demo {
            h2 {
                color: #e2e8f0;
            }

            .demo-preview {
                background: #1a202c;
                border-color: #4a5568;

                .demo-instructions {
                    background: #2d3748;
                    border-left-color: #8b5cf6;
                    color: #cbd5e0;
                }
            }
        }

        .draggable-card {
            background: #2d3748;
            border-color: #4a5568;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

            &:hover {
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            }

            .card-content {
                p {
                    color: #cbd5e0;
                }

                .card-info {
                    background: #1a202c;
                    border-color: #4a5568;

                    .info-item {
                        color: #a0aec0;

                        strong {
                            color: #e2e8f0;
                        }
                    }
                }
            }
        }
    }
}

@media (max-width: 768px) {
    .basic-draggable-demo {
        padding: 1rem;

        .demo-container {
            grid-template-columns: 1fr;
        }
    }
}
</style>