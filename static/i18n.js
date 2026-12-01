(() => {
  "use strict";
  const dictionaries = {
    ru: {
      "语言":"Язык","订阅转换":"Конвертер подписок","刷新":"Обновить","保存":"Сохранить","下载 YAML":"Скачать YAML",
      "节点":"Узлы","订阅":"Подписки","最近刷新":"Последнее обновление","从未":"Никогда",
      "订阅链接":"Ссылка подписки","当前订阅地址":"Текущий адрес подписки","复制订阅链接":"Копировать ссылку",
      "打开订阅":"Открыть подписку","Mihomo 订阅 URL":"URL подписки Mihomo",
      "正在生成订阅链接...":"Создание ссылки подписки…","订阅链接会根据你当前访问页面使用的主机名和端口自动生成。":"Ссылка подписки автоматически формируется с учётом имени хоста и порта текущей страницы.",
      "配置":"Настройки","快速转换":"Быстрая конвертация","模式切换":"Переключение режима","默认模式":"Простой режим","高级模式":"Расширенный режим",
      "保存配置":"Сохранить настройки","订阅链接":"Ссылка подписки","直接粘贴远程订阅链接，例如：https://example.com/sub?token=xxx":"Вставьте ссылку на удалённую подписку, например: https://example.com/sub?token=xxx",
      "生成转换订阅链接":"Создать ссылку конвертации","清空":"Очистить","打开结果":"Открыть результат",
      "默认模式仅使用当前输入的远程订阅链接，规则与输出格式沿用你已经配置好的转换参数。":"В простом режиме используется только указанная удалённая подписка. Правила и формат вывода берутся из текущих настроек конвертации.",
      "远程订阅":"Удалённые подписки","新增":"Добавить","手动导入":"Ручной импорт","支持格式":"Поддерживаемые форматы",
      "YAML 配置":"Конфигурация YAML","WireGuard 配置片段":"Фрагмент конфигурации WireGuard","规则集选择":"Выбор наборов правил",
      "附加规则":"Дополнительные правила","规则列表":"Список правил","每行一条 Mihomo 规则，例如：":"Одна директива Mihomo на строку, например:",
      "自定义规则提供器":"Пользовательские провайдеры правил","新增提供器":"Добавить провайдер","DNS 配置":"Настройки DNS",
      "预览":"Предпросмотр","当前 YAML":"Текущий YAML","刷新预览":"Обновить предпросмотр","复制":"Копировать",
      "正在加载 YAML 预览…":"Загрузка предпросмотра YAML…",
      "加载配置失败。":"Не удалось загрузить настройки.","默认模式请输入订阅链接并点击生成。":"В простом режиме введите ссылку подписки и нажмите «Создать».",
      "无法加载 YAML 预览。":"Не удалось загрузить предпросмотр YAML.","预览已刷新。":"Предпросмотр обновлён.",
      "刷新失败。":"Не удалось обновить.","刷新完成，已渲染 {n} 个节点。":"Обновление завершено. Обработано узлов: {n}.",
      "保存配置失败。":"Не удалось сохранить настройки.","配置已保存，但渲染输出刷新失败。":"Настройки сохранены, но не удалось обновить результат.",
      "配置已保存并重新生成输出。":"Настройки сохранены, результат создан заново.","请先在默认模式输入订阅链接并点击生成。":"Сначала введите ссылку подписки в простом режиме и нажмите «Создать».",
      "请先生成转换订阅链接。":"Сначала создайте ссылку конвертации.","订阅链接已复制。":"Ссылка подписки скопирована.",
      "复制订阅链接失败，请手动复制。":"Не удалось скопировать ссылку. Скопируйте её вручную.","导入与规则":"Импорт и правила",
      "转换结果":"Результат конвертации","转换后订阅地址":"Адрес преобразованной подписки","转换订阅 URL":"URL конвертации",
      "请先输入订阅链接。":"Сначала введите ссылку подписки.","转换订阅链接已生成。":"Ссылка конвертации создана.",
      "广告拦截":"Блокировка рекламы","核心组":"Основные","拦截广告和追踪器":"Блокирует рекламу и трекеры","私有网络":"Частные сети",
      "局域网和私有地址直连":"Прямое подключение к локальным и частным адресам","国内服务":"Локальные сервисы",
      "国内域名与服务直连":"Прямое подключение к локальным доменам и сервисам","非中国":"Вне Китая",
      "非中国域名走代理":"Домены за пределами Китая через прокси","漏网之鱼":"Остальной трафик",
      "未匹配到任何规则的流量":"Трафик, не совпавший ни с одним правилом","常用服务":"Популярные сервисы",
      "AI 服务":"Сервисы ИИ","OpenAI、Claude 等":"OpenAI, Claude и другие","油管视频":"YouTube",
      "YouTube、YouTube Music":"YouTube и YouTube Music","谷歌服务":"Сервисы Google","Google 搜索、Gmail、Drive":"Google Поиск, Gmail, Drive",
      "技术服务":"Технические сервисы","社交通讯":"Мессенджеры","微软服务":"Сервисы Microsoft","Microsoft 365、Bing、Azure":"Microsoft 365, Bing, Azure",
      "苹果服务":"Сервисы Apple","iCloud、App Store、Apple Music":"iCloud, App Store, Apple Music","奈飞":"Netflix","Netflix 流媒体":"Стриминг Netflix",
      "固定兜底":"Фиксированное правило","已选":"Выбрано","选择":"Выбрать","代理组":"Группа прокси","删除":"Удалить",
      "名称":"Название","类型":"Тип","启用":"Включено","健康检查 URL":"URL проверки доступности","检测间隔":"Интервал проверки",
      "成员":"Участники","尚未选择成员":"Участники не выбраны","还没有配置自定义代理组。":"Пользовательские группы прокси ещё не настроены.",
      "全部协议":"Все протоколы","全部地区":"Все регионы","当前命中 {a} / {b} 个节点。":"Подходит узлов: {a} из {b}.",
      "监听地址":"Адрес прослушивания","监听端口":"Порт прослушивания","模板":"Шаблон","输出路径":"Путь вывода","缓存目录":"Каталог кэша",
      "刷新间隔":"Интервал обновления","拉取超时":"Тайм-аут загрузки","单订阅最大字节":"Максимальный размер подписки (байт)",
      "模式":"Режим","日志级别":"Уровень журналирования","默认 DNS":"DNS по умолчанию","主 DNS":"Основной DNS",
      "回退 DNS":"Резервный DNS","Fake-IP 排除":"Исключения Fake-IP","记忆策略选择":"Запоминать выбранную стратегию",
      "保存 Fake-IP":"Сохранять Fake-IP","启用嗅探":"Включить определение протоколов","TLS 端口":"Порты TLS","HTTP 端口":"Порты HTTP",
      "规则提供器":"Провайдер правил","策略组":"Группа политики","行为":"Поведение","格式":"Формат","下载代理":"Прокси для загрузки",
      "更新间隔":"Интервал обновления","URL":"URL","文件路径":"Путь к файлу","每行一条规则，例如：":"Одна запись правила на строку, например:",
      "还没有配置自定义规则提供器。":"Пользовательские провайдеры правил ещё не настроены.","规则集已更新。":"Наборы правил обновлены.",
      "订阅源":"Источник подписки","收起节点":"Свернуть узлы","筛选节点":"Фильтр узлов","隐藏地址":"Скрыть адрес","显示地址":"Показать адрес",
      "跳过 TLS 校验":"Пропускать проверку TLS","包含关键词":"Включать ключевые слова","排除关键词":"Исключать ключевые слова",
      "JP":"JP","日本":"Япония","香港":"Гонконг","试用":"Пробный период","过期":"Истёк","倍率":"Множитель",
      "手动节点筛选":"Фильтр узлов вручную","保留":"Оставить","正在加载节点列表...":"Загрузка списка узлов…",
      "展开后会自动加载该订阅的节点列表。":"Список узлов этой подписки загрузится автоматически при раскрытии.",
      "当前订阅没有可筛选节点。可先检查订阅链接，或点击刷新后再试。":"В подписке нет узлов для фильтрации. Проверьте ссылку или попробуйте обновить список.",
      "搜索节点":"Поиск узлов","全部保留":"Оставить все","全部排除":"Исключить все","节点筛选已更新。":"Фильтр узлов обновлён.",
      "加载节点列表失败。":"Не удалось загрузить список узлов.","手动源":"Ручной источник","节点 / YAML 内容":"Узлы / содержимое YAML",
      "还没有配置手动导入内容。":"Нет данных для ручного импорта.","可选成员":"Доступные участники","当前筛选条件下没有可选成员。":"Нет участников, соответствующих фильтру.",
      "添加":"Добавить","已选成员":"Выбранные участники","尚未选择成员。":"Участники не выбраны.","移除":"Убрать",
      "分组":"Группа","开启":"Вкл.","关闭":"Выкл.","当前没有可复制的 YAML 内容。":"Нет содержимого YAML для копирования.",
      "YAML 已复制到剪贴板。":"YAML скопирован в буфер обмена.","复制失败，请手动复制。":"Не удалось скопировать. Скопируйте вручную.",
      "请求失败，请检查守护进程。":"Ошибка запроса. Проверьте, запущена ли служба."
    },
    en: {
      "语言":"Language","订阅转换":"Subscription Converter","刷新":"Refresh","保存":"Save","下载 YAML":"Download YAML",
      "节点":"Nodes","订阅":"Subscriptions","最近刷新":"Last refresh","从未":"Never",
      "订阅链接":"Subscription URL","当前订阅地址":"Current subscription URL","复制订阅链接":"Copy subscription URL",
      "打开订阅":"Open subscription","Mihomo 订阅 URL":"Mihomo subscription URL","正在生成订阅链接...":"Generating subscription URL…",
      "配置":"Configuration","快速转换":"Quick conversion","模式切换":"Mode switch","默认模式":"Basic mode","高级模式":"Advanced mode",
      "保存配置":"Save configuration","生成转换订阅链接":"Generate converted subscription URL","清空":"Clear","打开结果":"Open result",
      "远程订阅":"Remote subscriptions","新增":"Add","手动导入":"Manual import","支持格式":"Supported formats","YAML 配置":"YAML configuration",
      "WireGuard 配置片段":"WireGuard configuration snippet","规则集选择":"Rule set selection","附加规则":"Additional rules",
      "规则列表":"Rules","自定义规则提供器":"Custom rule providers","新增提供器":"Add provider","DNS 配置":"DNS configuration",
      "预览":"Preview","当前 YAML":"Current YAML","刷新预览":"Refresh preview","复制":"Copy","正在加载 YAML 预览…":"Loading YAML preview…",
      "加载配置失败。":"Failed to load configuration.","默认模式请输入订阅链接并点击生成。":"Enter a subscription URL in Basic mode and click Generate.",
      "无法加载 YAML 预览。":"Unable to load YAML preview.","预览已刷新。":"Preview refreshed.","刷新失败。":"Refresh failed.",
      "保存配置失败。":"Failed to save configuration.","配置已保存并重新生成输出。":"Configuration saved and output regenerated.",
      "请先输入订阅链接。":"Enter a subscription URL first.","转换订阅链接已生成。":"Converted subscription URL generated.",
      "广告拦截":"Ad blocking","核心组":"Core","私有网络":"Private networks","国内服务":"Domestic services","非中国":"Outside China",
      "漏网之鱼":"Final match","常用服务":"Common services","AI 服务":"AI services","油管视频":"YouTube","谷歌服务":"Google services",
      "技术服务":"Developer services","社交通讯":"Messaging","微软服务":"Microsoft services","苹果服务":"Apple services","奈飞":"Netflix",
      "固定兜底":"Fixed fallback","已选":"Selected","选择":"Select","代理组":"Proxy group","删除":"Delete","名称":"Name","类型":"Type",
      "启用":"Enabled","健康检查 URL":"Health check URL","检测间隔":"Check interval","成员":"Members","尚未选择成员":"No members selected",
      "还没有配置自定义代理组。":"No custom proxy groups configured.","全部协议":"All protocols","全部地区":"All regions",
      "监听地址":"Listen address","监听端口":"Listen port","模板":"Template","输出路径":"Output path","缓存目录":"Cache directory",
      "刷新间隔":"Refresh interval","拉取超时":"Fetch timeout","单订阅最大字节":"Maximum subscription size (bytes)",
      "模式":"Mode","日志级别":"Log level","默认 DNS":"Default DNS","主 DNS":"Primary DNS","回退 DNS":"Fallback DNS",
      "Fake-IP 排除":"Fake-IP exclusions","记忆策略选择":"Remember selected policy","保存 Fake-IP":"Store Fake-IP",
      "启用嗅探":"Enable sniffing","TLS 端口":"TLS ports","HTTP 端口":"HTTP ports","规则提供器":"Rule provider",
      "策略组":"Policy group","行为":"Behavior","格式":"Format","下载代理":"Download proxy","更新间隔":"Update interval",
      "文件路径":"File path","规则集已更新。":"Rule sets updated.","订阅源":"Subscription source","收起节点":"Collapse nodes",
      "筛选节点":"Filter nodes","隐藏地址":"Hide URL","显示地址":"Show URL","跳过 TLS 校验":"Skip TLS verification",
      "包含关键词":"Include keywords","排除关键词":"Exclude keywords","手动节点筛选":"Manual node filtering",
      "保留":"Keep","正在加载节点列表...":"Loading node list…","搜索节点":"Search nodes","全部保留":"Keep all",
      "全部排除":"Exclude all","节点筛选已更新。":"Node filter updated.","加载节点列表失败。":"Failed to load node list.",
      "手动源":"Manual source","节点 / YAML 内容":"Node / YAML content","可选成员":"Available members",
      "已选成员":"Selected members","添加":"Add","移除":"Remove","分组":"Group","开启":"On","关闭":"Off",
      "当前没有可复制的 YAML 内容。":"There is no YAML content to copy.","YAML 已复制到剪贴板。":"YAML copied to clipboard.",
      "复制失败，请手动复制。":"Copy failed. Please copy manually.","请求失败，请检查守护进程。":"Request failed. Check that the service is running."
    },
    zh: {}
  };
  const patterns = [
    [/^刷新完成，已渲染 (\d+) 个节点。$/, n => ({ru:`Обновление завершено. Обработано узлов: ${n}.`,en:`Refresh complete. Rendered ${n} nodes.`})],
    [/^当前命中 (\d+) \/ (\d+) 个节点。$/, (a,b) => ({ru:`Подходит узлов: ${a} из ${b}.`,en:`Matching nodes: ${a} / ${b}.`})],
    [/^订阅源 (\d+)$/, n => ({ru:`Источник подписки ${n}`,en:`Subscription source ${n}`})],
    [/^代理组 (\d+)$/, n => ({ru:`Группа прокси ${n}`,en:`Proxy group ${n}`})],
    [/^规则提供器 (\d+)$/, n => ({ru:`Провайдер правил ${n}`,en:`Rule provider ${n}`})],
    [/^手动源 (\d+)$/, n => ({ru:`Ручной источник ${n}`,en:`Manual source ${n}`})]
  ];
  let language = localStorage.getItem("subconv-next-language") || "ru";
  if (!["ru","en","zh"].includes(language)) language = "ru";
  const translate = value => {
    const source = value.trim();
    if (language === "zh") return value;
    const dict = dictionaries[language];
    if (dict[source]) return value.replace(source, dict[source]);
    for (const [pattern, render] of patterns) {
      const match = source.match(pattern);
      if (match) return value.replace(source, render(...match.slice(1))[language]);
    }
    return value;
  };
  const originalText = new WeakMap();
  const renderedText = new WeakMap();
  const translateTree = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!node.parentElement?.closest("script,style,textarea,pre,code,option")) {
        const current = node.nodeValue;
        if (!originalText.has(node) || renderedText.get(node) !== current) originalText.set(node, current);
        const next = translate(originalText.get(node));
        if (next !== current) node.nodeValue = next;
        renderedText.set(node, next);
      }
    });
    root.querySelectorAll?.("[placeholder],[title],[aria-label]").forEach(el => {
      for (const attr of ["placeholder","title","aria-label"]) {
        const value = el.getAttribute(attr);
        if (value) el.setAttribute(attr, translate(value));
      }
    });
  };
  const apply = next => {
    language = next;
    localStorage.setItem("subconv-next-language", language);
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.getElementById("language-switch").value = language;
    translateTree(document.body);
  };
  document.addEventListener("DOMContentLoaded", () => {
    const picker = document.getElementById("language-switch");
    picker.value = language;
    picker.addEventListener("change", () => apply(picker.value));
    translateTree(document.body);
    const observer = new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          originalText.set(node, node.nodeValue);
          const value = translate(node.nodeValue);
          if (value !== node.nodeValue) node.nodeValue = value;
          renderedText.set(node, value);
        } else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
      });
    }));
    observer.observe(document.body, {childList:true,subtree:true});
    apply(language);
  });
})();
