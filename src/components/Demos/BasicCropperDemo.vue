<script setup>
import { ref, computed } from 'vue';
import { useData } from 'vitepress';
import BasicCropper from '../BasicCropper.vue';
import { useDragDrop } from '../../composables/useDragDropComposable';

const { isDark } = useData();

// Image state
const currentImage = ref('');
const croppedImage = ref('');
const cropImageNv = ref(false);
const cropperRef = ref(null);

// Cropper settings
const cropperWidth = ref(400);
const cropperHeight = ref(400);
const fullSizeCropper = ref(false);

// Drag and drop
const emit = (eventName, payload) => {
    console.log(eventName, payload);
};

const { dragImgStart, dragImg, dropImg } = useDragDrop(emit);

// Sample images
const sampleImages = [
    {
        id: 1,
        name: 'Sample Image 1',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    },
    {
        id: 2,
        name: 'Sample Image 2',
        url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=600&fit=crop',
    },
    {
        id: 3,
        name: 'Sample Image 3',
        url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
    },
];

// Methods
const loadSampleImage = (imageUrl) => {
    currentImage.value = imageUrl;
    croppedImage.value = '';
    cropImageNv.value = false;
};

const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentImage.value = e.target.result;
            croppedImage.value = '';
            cropImageNv.value = false;
        };
        reader.readAsDataURL(file);
    }
};

const handleCrop = () => {
    cropImageNv.value = true;
};

const handleImageCropped = (base64Image) => {
    croppedImage.value = base64Image;
    cropImageNv.value = false;
};

const downloadCroppedImage = () => {
    if (!croppedImage.value) return;

    const link = document.createElement('a');
    link.href = croppedImage.value;
    link.download = 'cropped-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const resetCropper = () => {
    currentImage.value = '';
    croppedImage.value = '';
    cropImageNv.value = false;
};

// Drag and drop handlers
const handleDragStart = (event, imageUrl) => {
    dragImgStart(event, { imageUrl });
};

const handleDrag = (event, imageUrl) => {
    dragImg(event, { imageUrl });
};

const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentImage.value = e.target.result;
            croppedImage.value = '';
            cropImageNv.value = false;
        };
        reader.readAsDataURL(file);
    }
    dropImg(event, {});
};

const handleDragOver = (event) => {
    event.preventDefault();
};

// Computed
const hasImage = computed(() => currentImage.value !== '');
const hasCroppedImage = computed(() => croppedImage.value !== '');
</script>

<template>
    <div class="basic-cropper-demo" :class="{ 'dark-mode': isDark }">
        <div class="demo-header">
            <h1>Basic Cropper Component Demo</h1>
            <p>Interactive image cropper with drag & drop, custom stencil, and real-time preview</p>
        </div>

        <div class="demo-container">
            <!-- Cropper Area -->
            <div class="cropper-area">
                <h2>Cropper</h2>
                <div class="cropper-wrapper">
                    <!-- Upload and Sample Images (shown when no image) -->
                    <div v-if="!hasImage" class="upload-section">
                        <!-- Image Upload -->
                        <div class="upload-container">
                            <h3>Load Image</h3>
                            <div class="file-upload-area" @drop="handleDrop" @dragover="handleDragOver">
                                <input type="file" accept="image/*" @change="handleFileUpload" id="file-input"
                                    class="file-input" />
                                <label for="file-input" class="file-label">
                                    <span class="upload-icon">📁</span>
                                    <span>Click to upload or drag & drop</span>
                                </label>
                            </div>
                        </div>

                        <!-- Sample Images -->
                        <div class="samples-container">
                            <h3>Or Select a Sample Image</h3>
                            <div class="sample-images">
                                <div v-for="image in sampleImages" :key="image.id" class="sample-image-item" draggable="true"
                                    @dragstart="(e) => handleDragStart(e, image.url)" @drag="(e) => handleDrag(e, image.url)"
                                    @click="loadSampleImage(image.url)">
                                    <img :src="image.url" :alt="image.name" />
                                    <span>{{ image.name }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Cropper (shown when image is loaded) -->
                    <BasicCropper v-else ref="cropperRef" :init-image="currentImage" :crop-image-nv="cropImageNv"
                        :width="cropperWidth" :height="cropperHeight" :full-size-cropper="fullSizeCropper"
                        @image:cropped="handleImageCropped" />
                </div>

                <!-- Actions -->
                <div class="actions-section">
                    <button @click="handleCrop" :disabled="!hasImage" class="action-btn primary">
                        Crop Image
                    </button>
                    <button @click="downloadCroppedImage" :disabled="!hasCroppedImage" class="action-btn secondary">
                        Download Cropped
                    </button>
                    <button @click="resetCropper" class="action-btn danger">
                        Reset
                    </button>
                </div>
            </div>

            <!-- Preview Area -->
            <div class="preview-area">
                <h2>Cropped Preview</h2>
                <div class="preview-wrapper">
                    <div v-if="!hasCroppedImage" class="empty-state">
                        <div class="empty-icon">👁️</div>
                        <p>Cropped image will appear here</p>
                    </div>
                    <div v-else class="preview-image">
                        <img :src="croppedImage" alt="Cropped Image" />
                        <div class="preview-info">
                            <p>Cropped image ready!</p>
                            <button @click="downloadCroppedImage" class="download-btn">
                                Download
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.basic-cropper-demo {
    padding: 2rem;
    min-height: 100vh;
    background: #f5f7fa;

    .demo-header {
        text-align: center;
        margin-bottom: 2rem;

        h1 {
            margin: 0 0 0.5rem 0;
            font-size: 2rem;
            color: #333;
        }

        p {
            margin: 0;
            color: #666;
            font-size: 1rem;
        }
    }

    .demo-container {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
        margin-bottom: 3rem;

        @media (max-width: 1200px) {
            grid-template-columns: 1fr;
        }
    }

    .cropper-area,
    .preview-area {
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 12px;
        border: 1px solid #e0e0e0;
        width: 580px;

        h2 {
            margin: 0 0 1.5rem 0;
            font-size: 1.3rem;
            color: #333;
            font-weight: 600;
        }
    }

    .cropper-wrapper {
        background: white;
        border-radius: 8px;
        padding: 1rem;
        min-height: 500px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #e2e8f0;

        .upload-section {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            padding: 1rem;

            .upload-container,
            .samples-container {
                h3 {
                    margin: 0 0 1rem 0;
                    font-size: 1.1rem;
                    color: #444;
                    font-weight: 600;
                }
            }

            .file-upload-area {
                border: 2px dashed #667eea;
                border-radius: 8px;
                padding: 3rem 2rem;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
                background: #f8f9fa;

                &:hover {
                    background: #f0f4ff;
                    border-color: #5a67d8;
                }

                .file-input {
                    display: none;
                }

                .file-label {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.75rem;
                    cursor: pointer;

                    .upload-icon {
                        font-size: 3rem;
                    }

                    span {
                        font-size: 1rem;
                        color: #555;
                    }
                }
            }

            .sample-images {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
                gap: 1rem;

                .sample-image-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 1rem;
                    border: 2px solid #e0e0e0;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    background: white;

                    &:hover {
                        border-color: #667eea;
                        background: #f0f4ff;
                        transform: translateY(-2px);
                        box-shadow: 0 4px 8px rgba(102, 126, 234, 0.2);
                    }

                    img {
                        width: 100%;
                        height: 120px;
                        object-fit: cover;
                        border-radius: 4px;
                    }

                    span {
                        font-size: 0.875rem;
                        color: #555;
                        text-align: center;
                    }
                }
            }
        }
    }


    .actions-section {
        margin-top: 1.5rem;
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;

        .action-btn {
            flex: 1;
            min-width: 120px;
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 6px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
            font-size: 0.9rem;

            &.primary {
                background: #667eea;
                color: white;

                &:hover:not(:disabled) {
                    background: #5a67d8;
                }
            }

            &.secondary {
                background: #48bb78;
                color: white;

                &:hover:not(:disabled) {
                    background: #38a169;
                }
            }

            &.danger {
                background: #f56565;
                color: white;

                &:hover {
                    background: #e53e3e;
                }
            }

            &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
        }
    }

    .preview-wrapper {
        background: white;
        border-radius: 8px;
        padding: 1rem;
        min-height: 400px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #e2e8f0;

        .empty-state {
            text-align: center;
            color: #999;

            .empty-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }

            p {
                font-size: 0.9rem;
            }
        }

        .preview-image {
            width: 100%;
            text-align: center;

            img {
                max-width: 100%;
                max-height: 350px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }

            .preview-info {
                margin-top: 1rem;

                p {
                    margin: 0 0 0.5rem 0;
                    color: #555;
                }

                .download-btn {
                    padding: 0.5rem 1rem;
                    background: #667eea;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 500;
                    transition: background 0.2s;

                    &:hover {
                        background: #5a67d8;
                    }
                }
            }
        }
    }

    // Dark mode styles
    &.dark-mode {
        background: #1a202c;

        .demo-header {
            h1 {
                color: #e2e8f0;
            }

            p {
                color: #cbd5e0;
            }
        }

        .cropper-wrapper {
            .upload-section {
                .upload-container,
                .samples-container {
                    h3 {
                        color: #e2e8f0;
                    }
                }

                .file-upload-area {
                    background: #2d3748;
                    border-color: #4a5568;

                    &:hover {
                        background: #374151;
                        border-color: #8b5cf6;
                    }

                    .file-label {
                        span {
                            color: #cbd5e0;
                        }
                    }
                }

                .sample-images {
                    .sample-image-item {
                        background: #2d3748;
                        border-color: #4a5568;

                        &:hover {
                            background: #374151;
                            border-color: #8b5cf6;
                        }

                        span {
                            color: #cbd5e0;
                        }
                    }
                }
            }
        }


        .cropper-area,
        .preview-area {
            background: #1a202c;
            border-color: #4a5568;

            h2 {
                color: #e2e8f0;
            }
        }

        .cropper-wrapper {
            background: #2d3748;
            border-color: #4a5568;

            .empty-state {
                color: #a0aec0;
            }
        }

        .actions-section {
            .action-btn {
                &.primary {
                    background: #8b5cf6;

                    &:hover:not(:disabled) {
                        background: #7c3aed;
                    }
                }

                &.secondary {
                    background: #48bb78;

                    &:hover:not(:disabled) {
                        background: #38a169;
                    }
                }

                &.danger {
                    background: #f56565;

                    &:hover {
                        background: #e53e3e;
                    }
                }
            }
        }

        .preview-wrapper {
            background: #2d3748;
            border-color: #4a5568;

            .empty-state {
                color: #a0aec0;
            }

            .preview-image {
                .preview-info {
                    p {
                        color: #cbd5e0;
                    }

                    .download-btn {
                        background: #8b5cf6;

                        &:hover {
                            background: #7c3aed;
                        }
                    }
                }
            }
        }
    }
}

@media (max-width: 1200px) {
    .basic-cropper-demo {
        .demo-container {
            grid-template-columns: 1fr;
        }

        .control-panel {
            max-height: none;
        }
    }
}
</style>