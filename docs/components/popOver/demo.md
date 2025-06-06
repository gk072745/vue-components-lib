# PopOver Component Demo

This page demonstrates the PopOver component with various configurations and examples.

## Basic Confirmation Dialog

A simple confirmation dialog with primary and secondary buttons.

```vue
<template>
  <div>
    <button @click="showConfirmDialog = true" class="demo-button">
      Show Confirmation Dialog
    </button>
    
    <OPopOver
      v-if="showConfirmDialog"
      :popup="{ title: 'Delete Confirmation' }"
      :buttonConfig="confirmButtons"
      :showCloseIcon="true"
      @on-close-popup="handleClose"
    >
      <template #main>
        <div class="dialog-content">
          <p>Are you sure you want to delete this item? This action cannot be undone.</p>
        </div>
      </template>
    </OPopOver>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showConfirmDialog = ref(false)

const confirmButtons = [
  {
    buttonText: 'Cancel',
    classNames: ['secondary-button-v2'],
    action: () => handleCancel()
  },
  {
    buttonText: 'Delete',
    classNames: ['primary-button'],
    action: () => handleDelete()
  }
]

const handleClose = (reason) => {
  showConfirmDialog.value = false
  console.log('Dialog closed:', reason)
}

const handleCancel = () => {
  showConfirmDialog.value = false
}

const handleDelete = () => {
  // Simulate delete action
  console.log('Item deleted')
  showConfirmDialog.value = false
}
</script>

<style>
.demo-button {
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin: 1rem 0;
}

.dialog-content {
  padding: 1rem 0;
}
</style>
```

## Form Dialog with Validation

A form dialog that demonstrates validation error handling.

```vue
<template>
  <div>
    <button @click="showFormDialog = true" class="demo-button">
      Show Form Dialog
    </button>
    
    <OPopOver
      v-if="showFormDialog"
      :popup="{ title: 'Create New User' }"
      :buttonConfig="formButtons"
      :showCloseIcon="true"
      :showMandatoryFieldsError="hasValidationError"
      :showMandatoryFieldsErrorMsg="validationMessage"
      @on-close-popup="handleFormClose"
    >
      <template #main>
        <div class="form-content">
          <div class="form-group">
            <label>Name *</label>
            <input 
              v-model="formData.name" 
              type="text" 
              placeholder="Enter full name"
              :class="{ error: errors.name }"
            />
          </div>
          
          <div class="form-group">
            <label>Email *</label>
            <input 
              v-model="formData.email" 
              type="email" 
              placeholder="Enter email address"
              :class="{ error: errors.email }"
            />
          </div>
          
          <div class="form-group">
            <label>Role</label>
            <select v-model="formData.role">
              <option value="">Select a role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>
        </div>
      </template>
    </OPopOver>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const showFormDialog = ref(false)
const hasValidationError = ref(false)
const validationMessage = ref('Please fill all required fields')
const isSubmitting = ref(false)

const formData = reactive({
  name: '',
  email: '',
  role: ''
})

const errors = reactive({
  name: false,
  email: false
})

const formButtons = computed(() => [
  {
    buttonText: 'Cancel',
    classNames: ['secondary-button-v3'],
    action: () => handleFormCancel()
  },
  {
    buttonText: 'Create User',
    classNames: ['primary-button'],
    action: () => handleFormSubmit(),
    showSpinningLoader: isSubmitting.value
  }
])

const validateForm = () => {
  errors.name = !formData.name.trim()
  errors.email = !formData.email.trim() || !isValidEmail(formData.email)
  
  const hasErrors = errors.name || errors.email
  hasValidationError.value = hasErrors
  
  if (hasErrors) {
    validationMessage.value = 'Please correct the highlighted fields'
  }
  
  return !hasErrors
}

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const handleFormSubmit = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    console.log('User created:', formData)
    showFormDialog.value = false
    resetForm()
  } catch (error) {
    console.error('Failed to create user:', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleFormCancel = () => {
  showFormDialog.value = false
  resetForm()
}

const handleFormClose = () => {
  showFormDialog.value = false
  resetForm()
}

const resetForm = () => {
  Object.assign(formData, { name: '', email: '', role: '' })
  Object.assign(errors, { name: false, email: false })
  hasValidationError.value = false
  isSubmitting.value = false
}
</script>

<style>
.form-content {
  padding: 1rem 0;
  min-width: 400px;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group input.error {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
</style>
```

## Custom Header and Footer

A dialog with completely custom header and footer sections.

```vue
<template>
  <div>
    <button @click="showCustomDialog = true" class="demo-button">
      Show Custom Dialog
    </button>
    
    <OPopOver
      v-if="showCustomDialog"
      :popup="{ title: 'This title will be overridden' }"
      @on-close-popup="handleCustomClose"
    >
      <template #header>
        <div class="custom-header">
          <div class="header-left">
            <div class="header-icon">📊</div>
            <div>
              <h3>Analytics Report</h3>
              <p>Generated on {{ currentDate }}</p>
            </div>
          </div>
          <button class="custom-close-btn" @click="handleCustomClose">
            ✕
          </button>
        </div>
      </template>
      
      <template #main>
        <div class="custom-content">
          <div class="stats-grid">
            <div class="stat-card">
              <h4>Total Users</h4>
              <p class="stat-number">2,847</p>
              <span class="stat-change positive">+12%</span>
            </div>
            <div class="stat-card">
              <h4>Revenue</h4>
              <p class="stat-number">$45,231</p>
              <span class="stat-change positive">+8%</span>
            </div>
            <div class="stat-card">
              <h4>Conversion Rate</h4>
              <p class="stat-number">3.24%</p>
              <span class="stat-change negative">-2%</span>
            </div>
          </div>
        </div>
      </template>
      
      <template #footer>
        <div class="custom-footer">
          <div class="footer-left">
            <small>Last updated: 2 minutes ago</small>
          </div>
          <div class="footer-right">
            <button class="custom-btn secondary" @click="exportReport">
              Export PDF
            </button>
            <button class="custom-btn primary" @click="refreshData">
              Refresh Data
            </button>
          </div>
        </div>
      </template>
    </OPopOver>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const showCustomDialog = ref(false)

const currentDate = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const handleCustomClose = () => {
  showCustomDialog.value = false
}

const exportReport = () => {
  console.log('Exporting report...')
}

const refreshData = () => {
  console.log('Refreshing data...')
}
</script>

<style>
.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px 10px 0 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-icon {
  font-size: 2rem;
}

.header-left h3 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.header-left p {
  margin: 0;
  font-size: 0.875rem;
  opacity: 0.9;
}

.custom-close-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.custom-content {
  padding: 2rem 1.5rem;
  min-width: 500px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 0.5rem;
  text-align: center;
}

.stat-card h4 {
  margin: 0 0 0.5rem 0;
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.stat-number {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: #111827;
}

.stat-change {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
}

.stat-change.positive {
  background: #d1fae5;
  color: #065f46;
}

.stat-change.negative {
  background: #fee2e2;
  color: #991b1b;
}

.custom-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background: #f9fafb;
  border-radius: 0 0 10px 10px;
}

.footer-left small {
  color: #6b7280;
}

.footer-right {
  display: flex;
  gap: 0.5rem;
}

.custom-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.custom-btn.secondary {
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
}

.custom-btn.secondary:hover {
  background: #f9fafb;
}

.custom-btn.primary {
  background: #3b82f6;
  color: white;
}

.custom-btn.primary:hover {
  background: #2563eb;
}
</style>
```

## Multi-step Dialog

A dialog that demonstrates multiple steps with navigation.

```vue
<template>
  <div>
    <button @click="showWizardDialog = true" class="demo-button">
      Show Wizard Dialog
    </button>
    
    <OPopOver
      v-if="showWizardDialog"
      :popup="{ title: `Step ${currentStep} of 3: ${stepTitles[currentStep - 1]}` }"
      :buttonConfig="wizardButtons"
      :showCloseIcon="true"
      @on-close-popup="handleWizardClose"
    >
      <template #main>
        <div class="wizard-content">
          <!-- Step 1: Basic Info -->
          <div v-if="currentStep === 1" class="step-content">
            <h4>Basic Information</h4>
            <div class="form-group">
              <label>Project Name</label>
              <input v-model="wizardData.projectName" type="text" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="wizardData.description" rows="3"></textarea>
            </div>
          </div>
          
          <!-- Step 2: Configuration -->
          <div v-if="currentStep === 2" class="step-content">
            <h4>Configuration</h4>
            <div class="form-group">
              <label>Template</label>
              <select v-model="wizardData.template">
                <option value="">Select template</option>
                <option value="basic">Basic</option>
                <option value="advanced">Advanced</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div class="form-group">
              <label>Features</label>
              <div class="checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="wizardData.features" value="auth" />
                  Authentication
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" v-model="wizardData.features" value="database" />
                  Database
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" v-model="wizardData.features" value="api" />
                  API Integration
                </label>
              </div>
            </div>
          </div>
          
          <!-- Step 3: Review -->
          <div v-if="currentStep === 3" class="step-content">
            <h4>Review & Confirm</h4>
            <div class="review-section">
              <div class="review-item">
                <strong>Project Name:</strong> {{ wizardData.projectName }}
              </div>
              <div class="review-item">
                <strong>Description:</strong> {{ wizardData.description }}
              </div>
              <div class="review-item">
                <strong>Template:</strong> {{ wizardData.template }}
              </div>
              <div class="review-item">
                <strong>Features:</strong> {{ wizardData.features.join(', ') || 'None selected' }}
              </div>
            </div>
          </div>
          
          <!-- Progress indicator -->
          <div class="progress-indicator">
            <div 
              v-for="step in 3" 
              :key="step"
              class="progress-step"
              :class="{ active: step === currentStep, completed: step < currentStep }"
            >
              {{ step }}
            </div>
          </div>
        </div>
      </template>
    </OPopOver>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const showWizardDialog = ref(false)
const currentStep = ref(1)

const stepTitles = ['Basic Info', 'Configuration', 'Review']

const wizardData = reactive({
  projectName: '',
  description: '',
  template: '',
  features: []
})

const wizardButtons = computed(() => {
  const buttons = []
  
  if (currentStep.value > 1) {
    buttons.push({
      buttonText: 'Previous',
      classNames: ['secondary-button-v2'],
      action: () => previousStep()
    })
  }
  
  buttons.push({
    buttonText: 'Cancel',
    classNames: ['secondary-button-v3'],
    action: () => handleWizardClose()
  })
  
  if (currentStep.value < 3) {
    buttons.push({
      buttonText: 'Next',
      classNames: ['primary-button'],
      action: () => nextStep()
    })
  } else {
    buttons.push({
      buttonText: 'Create Project',
      classNames: ['primary-button'],
      action: () => completeWizard()
    })
  }
  
  return buttons
})

const nextStep = () => {
  if (currentStep.value < 3) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const completeWizard = () => {
  console.log('Project created:', wizardData)
  showWizardDialog.value = false
  resetWizard()
}

const handleWizardClose = () => {
  showWizardDialog.value = false
  resetWizard()
}

const resetWizard = () => {
  currentStep.value = 1
  Object.assign(wizardData, {
    projectName: '',
    description: '',
    template: '',
    features: []
  })
}
</script>

<style>
.wizard-content {
  min-width: 450px;
  padding: 1rem 0;
}

.step-content h4 {
  margin: 0 0 1.5rem 0;
  color: #374151;
}

.review-section {
  background: #f9fafb;
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
}

.review-item {
  margin-bottom: 0.75rem;
  display: flex;
  gap: 0.5rem;
}

.review-item:last-child {
  margin-bottom: 0;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: normal;
  cursor: pointer;
}

.progress-indicator {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.progress-step {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  border: 2px solid #d1d5db;
  color: #6b7280;
}

.progress-step.active {
  border-color: #3b82f6;
  background: #3b82f6;
  color: white;
}

.progress-step.completed {
  border-color: #10b981;
  background: #10b981;
  color: white;
}
</style> 