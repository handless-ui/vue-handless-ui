/* vue-handless-ui docs — live demos (real components from dist bundle) */
(function () {
    "use strict";

    if (!window.Vue || !window.VueHandlessUI) return;

    var UI = window.VueHandlessUI;

    function mount(name, options) {
        var nodes = document.querySelectorAll('[data-demo="' + name + '"]');
        Array.prototype.forEach.call(nodes, function (node) {
            var app = Vue.createApp(options);
            if (UI.default && UI.default.install) app.use(UI.default);
            app.mount(node);
        });
    }

    /* ---------------- Switch ---------------- */
    mount("switch", {
        data: function () {
            return { on: true };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>夜间模式</h4><p>开关没有任何默认样式，状态只体现在 class 上。</p></div>' +
            '    <ui-switch v-model="on"><span class="sr-only">夜间模式</span></ui-switch>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ on }}</code></div>' +
            '</div>'
    });

    /* ---------------- Radio ---------------- */
    mount("radio", {
        data: function () {
            return { plan: "pro" };
        },
        template:
            '<div class="demo-card">' +
            '  <ui-radio-group v-model="plan">' +
            '    <ui-radio value="starter"><span class="plan"><b>基础版</b><span>¥ 0 / 月 · 单人项目</span></span></ui-radio>' +
            '    <ui-radio value="pro"><span class="plan"><b>专业版</b><span>¥ 99 / 月 · 私有仓库与团队协作</span></span></ui-radio>' +
            '    <ui-radio value="team"><span class="plan"><b>团队版</b><span>¥ 299 / 月 · 权限、审计与 SLA</span></span></ui-radio>' +
            '  </ui-radio-group>' +
            '  <div class="readout"><span>v-model →</span><code>{{ plan }}</code></div>' +
            '</div>'
    });

    /* ---------------- Check ---------------- */
    mount("check", {
        data: function () {
            return { values: ["design", "code"] };
        },
        template:
            '<div class="demo-card">' +
            '  <ui-check-group v-model="values">' +
            '    <ui-check value="design"><span class="chip">设计</span></ui-check>' +
            '    <ui-check value="code"><span class="chip">工程</span></ui-check>' +
            '    <ui-check value="writing"><span class="chip">写作</span></ui-check>' +
            '    <ui-check value="research"><span class="chip">研究</span></ui-check>' +
            '  </ui-check-group>' +
            '  <div class="readout"><span>v-model →</span><code>{{ values.join(" / ") || "[]" }}</code></div>' +
            '</div>'
    });

    /* ---------------- Input ---------------- */
    mount("input", {
        data: function () {
            return { amount: 520.12 };
        },
        methods: {
            formatMoney: function (input) {
                var num = Number(input);
                if (isNaN(num)) return input;
                return num.toLocaleString("zh-CN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            },
            onlyNumber: function (next) {
                return String(next).replace(/[^\d.]/g, "");
            }
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row"><div><h4>金额</h4><p>聚焦时输入原始数字，失焦后格式化；输入过程由 pipe 过滤。</p></div></div>' +
            '  <ui-input v-model="amount" :format="formatMoney" :pipe="onlyNumber"></ui-input>' +
            '  <div class="readout"><span>v-model →</span><code>{{ amount }}</code></div>' +
            '</div>'
    });

    /* ---------------- Popup ---------------- */
    mount("popup", {
        data: function () {
            return { open: false };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>弹出层</h4><p>遮罩全屏固定，点击任意位置关闭；内容样式完全自定义。</p></div>' +
            '    <button class="btn small primary" @click="open = true">打开</button>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ open }}</code></div>' +
            '  <ui-popup v-model="open" @click="open = false">' +
            '    <div class="overlay-inner" @click="open = false">' +
            '      <div class="overlay-card" @click.stop>' +
            '        <span class="pill green">POPUP</span>' +
            '        <h4>这是你自定义的内容</h4>' +
            '        <p>组件只负责遮罩、层级与 300ms 淡入淡出，卡片由你决定。</p>' +
            '        <button class="btn small" @click="open = false">知道了</button>' +
            '      </div>' +
            '    </div>' +
            '  </ui-popup>' +
            '</div>'
    });
    /* ---------------- Select ---------------- */
    mount("select", {
        data: function () {
            return {
                city: "nj",
                cities: [
                    { value: "nj", label: "南京" },
                    { value: "sh", label: "上海" },
                    { value: "bj", label: "北京", disabled: true }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>收货城市</h4><p>options 数组驱动，选中后通过 v-model 回写；禁用项不会被方向键选中。</p></div>' +
            '    <ui-select v-model="city" :options="cities" aria-label="城市"></ui-select>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ city }}</code></div>' +
            '</div>'
    });

    /* ---------------- MultiSelect ---------------- */
    mount("multiselect", {
        data: function () {
            return {
                picked: ["nj"],
                cities: [
                    { value: "nj", label: "南京" },
                    { value: "sh", label: "上海" },
                    { value: "gz", label: "广州" },
                    { value: "sz", label: "深圳" }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>覆盖城市</h4><p>选中之后面板不会关闭，v-model 拿到的是新数组。</p></div>' +
            '    <ui-multi-select v-model="picked" :options="cities" aria-label="城市"></ui-multi-select>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ picked.join("、") }}</code></div>' +
            '</div>'
    });

    /* ---------------- Combobox ---------------- */
    mount("combobox", {
        data: function () {
            return {
                city: "",
                cities: [
                    { value: "nj", label: "南京" },
                    { value: "sh", label: "上海" },
                    { value: "gz", label: "广州" },
                    { value: "sz", label: "深圳" },
                    { value: "hz", label: "杭州" }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>搜索城市</h4><p>输入即过滤，失焦后面板关闭并恢复成已选项文案。</p></div>' +
            '    <ui-combobox v-model="city" :options="cities" placeholder="输入城市名" aria-label="搜索城市"></ui-combobox>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ city || "（空）" }}</code></div>' +
            '</div>'
    });

    /* ---------------- Slider ---------------- */
    mount("slider", {
        data: function () {
            return { range: [20, 60] };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>价格区间</h4><p>范围模式传数组；组件只给百分比变量，轨道和滑块都由 CSS 画。</p></div>' +
            '    <div class="slider-demo">' +
            '      <ui-slider v-model="range" :min="0" :max="100" :step="5" aria-label="价格区间"></ui-slider>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ range.join(" ~ ") }}</code></div>' +
            '</div>'
    });

    /* ---------------- Otp ---------------- */
    mount("otp", {
        data: function () {
            return { code: "12" };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>短信验证码</h4><p>自动跳格、退格回退，支持整段粘贴。</p></div>' +
            '    <ui-otp v-model="code" :length="6" aria-label="验证码"></ui-otp>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ JSON.stringify(code) }}</code></div>' +
            '</div>'
    });

    /* ---------------- NumberInput ---------------- */
    mount("numberinput", {
        data: function () {
            return { count: 3 };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>购买数量</h4><p>输入框、加减按钮与方向键共用一套步进与夹紧逻辑。</p></div>' +
            '    <ui-number-input v-model="count" :min="1" :max="10" aria-label="购买数量"></ui-number-input>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ count === undefined ? "undefined" : count }}</code></div>' +
            '</div>'
    });

    /* ---------------- TagInput ---------------- */
    mount("taginput", {
        data: function () {
            return { tags: ["react", "vue"] };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>关键词</h4><p>回车或逗号成词，重复标签会被忽略，最多 6 个。</p></div>' +
            '    <ui-tag-input v-model="tags" :max="6" aria-label="关键词"></ui-tag-input>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ tags.join("、") }}</code></div>' +
            '</div>'
    });

    /* ---------------- Rating ---------------- */
    mount("rating", {
        data: function () {
            return { score: 3.5 };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>满意度</h4><p>允许半星；指针按位置换算，方向键也能调整。</p></div>' +
            '    <ui-rating v-model="score" allow-half aria-label="满意度"></ui-rating>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ score }}</code></div>' +
            '</div>'
    });

    /* ---------------- FileUpload ---------------- */
    mount("fileupload", {
        data: function () {
            return { files: [] };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>附件</h4><p>只维护队列与体积校验，不发请求；真正上传由你在 update:modelValue 之后做。</p></div>' +
            '    <ui-file-upload v-model="files" multiple :max-count="3" :max-size="2097152" aria-label="附件"></ui-file-upload>' +
            '  </div>' +
            '  <div class="readout"><span>队列 →</span><code>{{ files.length }} 个文件</code></div>' +
            '</div>'
    });

    /* ---------------- Mention ---------------- */
    mount("mention", {
        data: function () {
            return {
                text: "",
                members: [
                    { value: "nj", label: "南京团队" },
                    { value: "sh", label: "上海团队" },
                    { value: "gz", label: "广州团队" }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>协作备注</h4>' +
            '      <p>输入 @ 弹出候选，回车或 Tab 把名字插入光标处。</p>' +
            '      <ui-mention v-model="text" :options="members" aria-label="备注"></ui-mention>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>v-model →</span><code>{{ JSON.stringify(text) }}</code></div>' +
            '</div>'
    });

    /* ---------------- Dialog ---------------- */
    mount("dialog", {
        data: function () {
            return { open: false };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div>' +
            '      <h4>发布方案</h4>' +
            '      <p>点按钮打开对话框：焦点进入面板，Esc 与点遮罩都能关。</p>' +
            '      <button class="btn primary small" type="button" @click="open = true">打开对话框</button>' +
            '    </div>' +
            '  </div>' +
            '  <ui-dialog v-model:open="open" title="发布方案" description="发布后所有协作者都会收到通知。" aria-label="发布确认">' +
            '    <p>确定要现在发布吗？</p>' +
            '    <div style="display:flex;gap:10px;margin-top:14px">' +
            '      <button class="btn small" type="button" @click="open = false">取消</button>' +
            '      <button class="btn primary small" type="button" @click="open = false">发布</button>' +
            '    </div>' +
            '  </ui-dialog>' +
            '  <div class="readout"><span>open →</span><code>{{ open }}</code></div>' +
            '</div>'
    });

    /* ---------------- AlertDialog ---------------- */
    mount("alertdialog", {
        data: function () {
            return { open: false, result: "" };
        },
        methods: {
            done: function (deleted) {
                this.result = deleted ? "已删除" : "已取消";
                this.open = false;
            }
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div>' +
            '      <h4>删除项目</h4>' +
            '      <p>Esc 与点遮罩都不关闭，必须点面板里的按钮。</p>' +
            '      <button class="btn small" type="button" @click="open = true">删除项目</button>' +
            '    </div>' +
            '  </div>' +
            '  <ui-alert-dialog v-model:open="open" title="删除项目" description="项目下的 12 个文件会一并删除，且无法恢复。">' +
            '    <button class="btn small" type="button" @click="done(false)">取消</button>' +
            '    <button class="btn small" type="button" style="color:#c8372d" @click="done(true)">确认删除</button>' +
            '  </ui-alert-dialog>' +
            '  <div class="readout"><span>结果 →</span><code>{{ result || "—" }}</code></div>' +
            '</div>'
    });

    /* ---------------- Drawer ---------------- */
    mount("drawer", {
        data: function () {
            return { open: false, only: true };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div>' +
            '      <h4>筛选抽屉</h4>' +
            '      <p>从右侧滑出；改成 bottom 就是移动端底部面板。</p>' +
            '      <button class="btn primary small" type="button" @click="open = true">打开抽屉</button>' +
            '    </div>' +
            '  </div>' +
            '  <ui-drawer v-model:open="open" placement="right" title="筛选条件" description="改动会立即应用到列表。">' +
            '    <label style="display:flex;gap:8px;padding:6px 0"><input type="checkbox" v-model="only" /> 只看未读</label>' +
            '    <button class="btn primary small" type="button" style="margin-top:14px" @click="open = false">应用筛选</button>' +
            '  </ui-drawer>' +
            '  <div class="readout"><span>只看未读 →</span><code>{{ only }}</code></div>' +
            '</div>'
    });

    /* ---------------- Popover ---------------- */
    mount("popover", {
        data: function () {
            return { open: false };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>快捷键说明</h4><p>点触发器打开；点面板外部或按 Esc 关闭。</p></div>' +
            '    <ui-popover v-model:open="open" aria-label="快捷键说明">' +
            '      <template #trigger><span>快捷键</span></template>' +
            '      <p>⌘ + K 打开命令面板，⌘ + S 保存，⌘ + / 查看全部快捷键。</p>' +
            '    </ui-popover>' +
            '  </div>' +
            '  <div class="readout"><span>open →</span><code>{{ open }}</code></div>' +
            '</div>'
    });

    /* ---------------- DropdownMenu ---------------- */
    mount("dropdownmenu", {
        data: function () {
            return {
                open: false,
                last: "",
                items: [
                    { key: "rename", label: "重命名" },
                    { key: "duplicate", label: "创建副本" },
                    { key: "share", label: "分享给他人", disabled: true },
                    { key: "delete", label: "删除", danger: true }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>更多操作</h4><p>触发器上按 ↓ 也能打开；方向键移动，Enter 选中。</p></div>' +
            '    <ui-dropdown-menu v-model:open="open" :items="items" aria-label="更多操作" @select="last = $event">' +
            '      <template #trigger><span>更多</span></template>' +
            '    </ui-dropdown-menu>' +
            '  </div>' +
            '  <div class="readout"><span>select →</span><code>{{ last || "—" }}</code></div>' +
            '</div>'
    });

    /* ---------------- ContextMenu ---------------- */
    mount("contextmenu", {
        data: function () {
            return {
                open: false,
                last: "",
                items: [
                    { key: "copy", label: "复制链接" },
                    { key: "rename", label: "重命名" },
                    { key: "delete", label: "删除", danger: true }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>文件操作</h4><p>在虚线区域内右键；键盘用 Shift + F10 呼出。</p>' +
            '      <ui-context-menu v-model:open="open" :items="items" aria-label="文件操作" @select="last = $event">' +
            '        <div class="context-demo">右键这里</div>' +
            '      </ui-context-menu>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>select →</span><code>{{ last || "—" }}</code></div>' +
            '</div>'
    });

    /* ---------------- Toast ---------------- */
    mount("toast", {
        data: function () {
            return { open: false };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div>' +
            '      <h4>保存提示</h4>' +
            '      <p>出现后约 2.6 秒自动消失，也会通过 aria-live 播报。</p>' +
            '      <button class="btn primary small" type="button" @click="open = true">保存</button>' +
            '    </div>' +
            '  </div>' +
            '  <ui-toast v-model:open="open" tone="success" placement="top-right" :duration="2600">已保存到「我的方案」</ui-toast>' +
            '  <div class="readout"><span>open →</span><code>{{ open }}</code></div>' +
            '</div>'
    });


    /* ---------------- Collapsible ---------------- */
    mount("collapsible", {
        data: function () { return { open: false }; },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>高级设置</h4>' +
            '      <p>点触发器或用 Enter / Space 展开，内容关闭时会被移除。</p>' +
            '      <ui-collapsible v-model:open="open" aria-label="高级设置">' +
            '        <template #trigger><span>高级设置</span></template>' +
            '        <p>只有展开时这段说明才会出现：缓存策略、并发上限、重试次数都在这里调。</p>' +
            '      </ui-collapsible>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>open →</span><code>{{ open }}</code></div>' +
            '</div>'
    });

    /* ---------------- Accordion ---------------- */
    mount("accordion", {
        data: function () {
            return {
                value: ["account"],
                items: [
                    { key: "account", title: "账号与安全" },
                    { key: "notify", title: "通知设置" },
                    { key: "billing", title: "账单与发票" }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>设置分组</h4>' +
            '      <p>multiple 开启后可以同时展开多项；触发器之间用上下键移动。</p>' +
            '      <ui-accordion v-model="value" :items="items" multiple>' +
            '        <template #default="{ item, open }">' +
            '          <p v-if="open">{{ item.title }}：这里是该分组的说明与开关。</p>' +
            '        </template>' +
            '      </ui-accordion>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>展开项 →</span><code>{{ JSON.stringify(value) }}</code></div>' +
            '</div>'
    });

    /* ---------------- Tabs ---------------- */
    mount("tabs", {
        data: function () {
            return {
                value: "overview",
                items: [
                    { key: "overview", label: "概览" },
                    { key: "activity", label: "动态" },
                    { key: "settings", label: "设置" },
                    { key: "billing", label: "账单", disabled: true }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>项目视图</h4>' +
            '      <p>左右键移动即切换，Home / End 跳首尾。</p>' +
            '      <ui-tabs v-model="value" :items="items" aria-label="项目视图">' +
            '        <template #default="{ item }"><p>{{ item.label }}：这里是对应的内容。</p></template>' +
            '      </ui-tabs>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>当前标签 →</span><code>{{ value }}</code></div>' +
            '</div>'
    });

    /* ---------------- Tree ---------------- */
    mount("tree", {
        data: function () {
            return {
                value: ["docs"],
                expanded: ["src"],
                items: [
                    { key: "src", label: "src", children: [
                        { key: "components", label: "components" },
                        { key: "utils", label: "utils" }
                    ] },
                    { key: "docs", label: "docs" },
                    { key: "readme", label: "README.md" }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>项目文件</h4>' +
            '      <p>点有子节点的行是展开，Enter 选中；多选请开 multiple。</p>' +
            '      <ui-tree v-model="value" :items="items" :default-expanded="expanded" aria-label="项目文件"></ui-tree>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>选中 →</span><code>{{ JSON.stringify(value) }}</code></div>' +
            '</div>'
    });

    /* ---------------- VirtualList ---------------- */
    mount("virtuallist", {
        data: function () {
            var rows = [];
            for (var index = 0; index < 3000; index += 1) rows.push("第 " + (index + 1) + " 条操作日志");
            return { rows: rows };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>3000 行日志</h4>' +
            '      <p>只渲染视口附近的行，DOM 数量与数据量无关。</p>' +
            '      <ui-virtual-list :items="rows" :height="260" :item-height="36" aria-label="操作日志">' +
            '        <template #default="{ item }"><span v-text="item"></span></template>' +
            '      </ui-virtual-list>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>总行数 →</span><code>{{ rows.length }}</code></div>' +
            '</div>'
    });

    /* ---------------- InfiniteScroll ---------------- */
    mount("infinitescroll", {
        data: function () {
            return {
                rows: Array.from({ length: 20 }, function (_, index) { return index; }),
                loading: false
            };
        },
        methods: {
            loadMore: function () {
                var self = this;
                if (this.loading) return;
                this.loading = true;
                setTimeout(function () {
                    self.rows = self.rows.concat(self.rows.length);
                    self.loading = false;
                }, 600);
            }
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row wide">' +
            '    <div>' +
            '      <h4>动态流</h4>' +
            '      <p>滚到底部自动加载；loading 为 true 时不会重复触发。</p>' +
            '      <ui-infinite-scroll :height="240" :loading="loading" aria-label="动态流" @loadmore="loadMore">' +
            '        <div v-for="row in rows" :key="row">第 <span v-text="row + 1"></span> 条</div>' +
            '      </ui-infinite-scroll>' +
            '    </div>' +
            '  </div>' +
            '  <div class="readout"><span>已加载 →</span><code>{{ rows.length }} 条</code></div>' +
            '</div>'
    });

    /* ---------------- Cascader ---------------- */
    mount("cascader", {
        data: function () {
            return {
                path: [],
                options: [
                    { value: "js", label: "江苏", children: [
                        { value: "nj", label: "南京" },
                        { value: "sz", label: "苏州" }
                    ] },
                    { value: "zj", label: "浙江", children: [{ value: "hz", label: "杭州" }] }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>地区</h4><p>点到有子节点的层级只展开下一列，点到叶子才提交。</p></div>' +
            '    <ui-cascader v-model="path" :options="options" placeholder="选择地区" aria-label="地区"></ui-cascader>' +
            '  </div>' +
            '  <div class="readout"><span>提交路径 →</span><code>{{ JSON.stringify(path) }}</code></div>' +
            '</div>'
    });

    /* ---------------- TreeSelect ---------------- */
    mount("treeselect", {
        data: function () {
            return {
                value: "",
                expanded: ["product"],
                options: [
                    { key: "product", label: "产品部", children: [
                        { key: "design", label: "设计组" },
                        { key: "pm", label: "产品组" }
                    ] },
                    { key: "tech", label: "技术部", children: [{ key: "fe", label: "前端组" }] }
                ]
            };
        },
        template:
            '<div class="demo-card">' +
            '  <div class="demo-row">' +
            '    <div><h4>所属部门</h4><p>点有子节点的行是展开，点叶子才选中并收起。</p></div>' +
            '    <ui-tree-select v-model="value" :options="options" :default-expanded="expanded" placeholder="选择部门" aria-label="部门"></ui-tree-select>' +
            '  </div>' +
            '  <div class="readout"><span>选中 →</span><code>{{ value || "—" }}</code></div>' +
            '</div>'
    });

})();
