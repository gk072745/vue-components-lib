import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import "./styles/main.scss";
import { createPinia } from "pinia";
import OMenu from "../../../src/components/OMenu.vue";
import OTable from "../../../src/components/OTable.vue";
import OAccordion from "../../../src/components/OAccordion.vue";
import ODatePicker from "../../../src/components/ODatePicker.vue";
import OFileInput from "../../../src/components/OFileInput.vue";
import OInput from "../../../src/components/OInput.vue";
import ORadio from "../../../src/components/ORadio.vue";
import OCheckbox from "../../../src/components/OCheckbox.vue";
import OScrollObserver from "../../../src/components/OScrollObserver.vue";
import OTabs from "../../../src/components/OTabs.vue";
import OTextArea from "../../../src/components/OTextArea.vue";
import ThemeWrapper from "../../components/ThemeWrapper.vue";
import FloatingNavButton from "../../components/FloatingNavButton.vue";
import OSliderGroup from "../../../src/components/OSliderGroup.vue";
import OSwitch from "../../../src/components/OSwitch.vue";
import OLoader from "../../../src/components/OLoader.vue";
import ORange from "../../../src/components/ORange.vue";
import OSlider from "../../../src/components/OSlider.vue";
import OChip from "../../../src/components/OChip.vue";
import OHorizontalAppBar from "../../../src/components/OHorizontalAppBar.vue";
import OVerticalAppBar from "../../../src/components/OVerticalAppBar.vue";
import OCircularProgress from "../../../src/components/OCircularProgress.vue";
import OLinearProgress from "../../../src/components/OLinearProgress.vue";
import OTimePicker from "../../../src/components/OTimePicker.vue";
import OToast from "../../../src/components/OToast.vue";
import OPopOver from "../../../src/components/OPopOver.vue";
import OBreadCrumb from "../../../src/components/OBreadCrumb.vue";
import OSnackbar from "../../../src/components/OSnackbar.vue";
import OPagination from "../../../src/components/OPagination.vue";
import ODropdown from "../../../src/components/ODropdown.vue";
import OSpotOverlay from "../../../src/components/OSpotOverlay.vue";
import OColorNameFinder from "../../../src/components/OColorNameFinder.vue";
import { useToast } from "../../../src/composables/useToastComposable.js";
import OTooltip from "../../../src/components/OTooltip.vue";
import ChatViewWrapper from "../../../src/components/ChatAgentComponents/ChatComponents/ChatViewWrapper.vue";
import DraggableChatBoxWrapper from "../../../src/components/ChatAgentComponents/ChatComponents/DraggableChatBoxWrapper.vue";
import OAutoComplete from "../../../src/components/OAutoComplete.vue";
import OComboBox from "../../../src/components/OComboBox.vue";
import BasicDraggable from "../../../src/components/BasicDraggable.vue";
import BasicDraggableDemo from "../../../src/components/Demos/BasicDraggableDemo.vue";
import BasicCropper from "../../../src/components/BasicCropper.vue";
import BasicCropperDemo from "../../../src/components/Demos/BasicCropperDemo.vue";
import OVirtualTree from "../../../src/components/VirtualTree.vue";
import GanttChart from "../../../src/components/GanttChart/GanttChart.vue";

const pinia = createPinia();

export default {
  extends: DefaultTheme,
  Layout() {
    return h(ThemeWrapper, null, {
      default: () => h(DefaultTheme.Layout),
    });
  },
  enhanceApp({ app }) {
    app.component("OMenu", OMenu);
    app.component("OTable", OTable);
    app.component("OAccordion", OAccordion);
    app.component("ODatePicker", ODatePicker);
    app.component("OFileInput", OFileInput);
    app.component("OInput", OInput);
    app.component("ORadio", ORadio);
    app.component("OCheckbox", OCheckbox);
    app.component("OScrollObserver", OScrollObserver);
    app.component("OTabs", OTabs);
    app.component("OTextArea", OTextArea);
    app.component("OSwitch", OSwitch);
    app.component("OSliderGroup", OSliderGroup);
    app.component("OLoader", OLoader);
    app.component("ORange", ORange);
    app.component("OSlider", OSlider);
    app.component("OChip", OChip);
    app.component("OToast", OToast);
    app.component("OHorizontalAppBar", OHorizontalAppBar);
    app.component("OVerticalAppBar", OVerticalAppBar);
    app.component("OCircularProgress", OCircularProgress);
    app.component("OLinearProgress", OLinearProgress);
    app.component("OTimePicker", OTimePicker);
    app.component("OPopOver", OPopOver);
    app.component("OBreadCrumb", OBreadCrumb);
    app.component("OSnackbar", OSnackbar);
    app.component("OPagination", OPagination);
    app.component("ODropdown", ODropdown);
    app.component("OTooltip", OTooltip);
    app.component("OSpotOverlay", OSpotOverlay);
    app.component("OColorNameFinder", OColorNameFinder);
    app.component("ChatViewWrapper", ChatViewWrapper);
    app.component("DraggableChatBoxWrapper", DraggableChatBoxWrapper);
    app.component("FloatingNavButton", FloatingNavButton);
    app.component("OAutoComplete", OAutoComplete);
    app.component("OComboBox", OComboBox);
    app.component("BasicDraggable", BasicDraggable);
    app.component("BasicDraggableDemo", BasicDraggableDemo);
    app.component("BasicCropper", BasicCropper);
    app.component("BasicCropperDemo", BasicCropperDemo);
    app.component("OVirtualTree", OVirtualTree);
    app.component("GanttChart", GanttChart);
    app.use(pinia);
  },
};
