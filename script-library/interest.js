/**
 * 回复感兴趣：进一步推进合作（interest）
 * ============================================================
 *
 * 新增话术：在数组中复制一个对象并修改内容。
 *
 * {
 *   id: "interest-new-script", // 全局唯一，建议使用英文短横线格式
 *   title: "话术标题",
 *   zh: `中文内容`,
 *   en: `English content`,
 * },
 *
 * category 会根据当前文件自动识别，不需要手动填写。
 * 多段文本使用反引号模板字符串，换行和 emoji 会原样保留。
 */

window.SCRIPT_LIBRARY_DATA = window.SCRIPT_LIBRARY_DATA || {};

window.SCRIPT_LIBRARY_DATA.interest = [
  {
    id: "interest-next-step",
    title: "感兴趣后：确认方向与推进合作",
    zh: `太棒了！很开心你对这次合作感兴趣 🎉

为了帮你更准确地匹配产品和内容方向，想先了解几个小问题：

1. 你平时更常分享哪一类美妆或护肤内容？
2. 目前账号的主要受众来自哪些地区？
3. 你更倾向于哪种合作形式：短视频种草、直播带货，还是两者结合？

确认方向后，我们会为你定制合作方案，并安排样品寄送。方便的话，也可以把你的收件地区和常用邮箱发给我们，我们会尽快推进下一步 ❤️`,
    en: `That's wonderful! We're really glad you're interested in working with us 🎉

To match you with the right products and content direction, we'd love to learn a little more:

1. What kind of beauty or skincare content do you usually share?
2. Where is most of your audience based?
3. Which collaboration format do you prefer: short-form videos, live shopping, or a mix of both?

Once we confirm the direction, we'll tailor a collaboration plan for you and arrange product samples. If convenient, please also share your shipping region and preferred email so we can move forward quickly ❤️`,
  },
];
