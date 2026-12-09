import type { App } from "vue";

import UiRadioGroup from "./RadioGroup";
import UiRadio from "./Radio";
import UiCheckGroup from "./CheckGroup";
import UiCheck from "./Check";
import UiSwitch from "./Switch";
import UiPopup from "./Popup";
import UiInput from "./Input";
import UiSelect from "./Select";
import UiMultiSelect from "./MultiSelect";
import UiCombobox from "./Combobox";
import UiSlider from "./Slider";
import UiOtp from "./Otp";
import UiNumberInput from "./NumberInput";
import UiTagInput from "./TagInput";
import UiRating from "./Rating";
import UiFileUpload from "./FileUpload";
import UiMention from "./Mention";
import UiDialog from "./Dialog";
import UiAlertDialog from "./Dialog/alertdialog";
import UiDrawer from "./Dialog/drawer";
import UiPopover from "./Popover";
import UiDropdownMenu from "./DropdownMenu";
import UiContextMenu from "./ContextMenu";
import UiToast from "./Toast";
import UiCollapsible from "./Collapsible";
import UiAccordion from "./Accordion";
import UiTabs from "./Tabs";
import UiTree from "./Tree";
import UiVirtualList from "./VirtualList";
import UiInfiniteScroll from "./InfiniteScroll";
import UiCascader from "./Cascader";
import UiTreeSelect from "./TreeSelect";

// 导出单独组件
export {
    UiRadioGroup, UiRadio,
    UiCheckGroup, UiCheck,
    UiSwitch,
    UiPopup,
    UiInput,
    UiSelect,
    UiMultiSelect,
    UiCombobox,
    UiSlider,
    UiOtp,
    UiNumberInput,
    UiTagInput,
    UiRating,
    UiFileUpload,
    UiMention,
    UiDialog,
    UiAlertDialog,
    UiDrawer,
    UiPopover,
    UiDropdownMenu,
    UiContextMenu,
    UiToast,
    UiCollapsible,
    UiAccordion,
    UiTabs,
    UiTree,
    UiVirtualList,
    UiInfiniteScroll,
    UiCascader,
    UiTreeSelect
};

// 实现 install 方法
export default {
    install(app: App) {
        app.component(UiRadioGroup.name as string, UiRadioGroup); app.component(UiRadio.name as string, UiRadio);
        app.component(UiCheckGroup.name as string, UiCheckGroup); app.component(UiCheck.name as string, UiCheck);
        app.component(UiSwitch.name as string, UiSwitch);
        app.component(UiPopup.name as string, UiPopup);
        app.component(UiInput.name as string, UiInput);
        app.component(UiSelect.name as string, UiSelect);
        app.component(UiMultiSelect.name as string, UiMultiSelect);
        app.component(UiCombobox.name as string, UiCombobox);
        app.component(UiSlider.name as string, UiSlider);
        app.component(UiOtp.name as string, UiOtp);
        app.component(UiNumberInput.name as string, UiNumberInput);
        app.component(UiTagInput.name as string, UiTagInput);
        app.component(UiRating.name as string, UiRating);
        app.component(UiFileUpload.name as string, UiFileUpload);
        app.component(UiMention.name as string, UiMention);
        app.component(UiDialog.name as string, UiDialog);
        app.component(UiAlertDialog.name as string, UiAlertDialog);
        app.component(UiDrawer.name as string, UiDrawer);
        app.component(UiPopover.name as string, UiPopover);
        app.component(UiDropdownMenu.name as string, UiDropdownMenu);
        app.component(UiContextMenu.name as string, UiContextMenu);
        app.component(UiToast.name as string, UiToast);
        app.component(UiCollapsible.name as string, UiCollapsible);
        app.component(UiAccordion.name as string, UiAccordion);
        app.component(UiTabs.name as string, UiTabs);
        app.component(UiTree.name as string, UiTree);
        app.component(UiVirtualList.name as string, UiVirtualList);
        app.component(UiInfiniteScroll.name as string, UiInfiniteScroll);
        app.component(UiCascader.name as string, UiCascader);
        app.component(UiTreeSelect.name as string, UiTreeSelect);
    }
}
