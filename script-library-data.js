/**
 * 双语话术数据源
 * ============================================================
 *
 * 新增话术只需要编辑本文件，不需要改 app.js：
 *
 * 1. 找到对应分类：
 *    - opening  开场话术
 *    - interest 回复感兴趣：进一步推进合作
 *    - longterm 长期合作
 *
 * 2. 复制下面这个对象并粘贴到对应数组：
 *
 *    {
 *      id: "opening-new-script", // 全局唯一，建议使用英文短横线格式
 *      title: "话术标题",
 *      zh: `中文内容`,
 *      en: `English content`,
 *    },
 *
 * 3. 保存并刷新页面即可生效。
 *
 * 说明：
 * - 多段文本使用反引号模板字符串，换行和 emoji 会原样保留。
 * - category 不需要手动填写，app.js 会根据所在数组自动补全。
 * - 修改已有内置话术后，未在页面中手动编辑过的用户会同步到新内容。
 * - 在页面中添加或编辑过的话术会作为用户自定义版本保存在 localStorage。
 */

window.SCRIPT_LIBRARY_DATA = {
  opening: [
    {
      id: "opening-brand-invitation",
      title: "首次联系：品牌合作邀约",
      zh: `Hi！你好呀 😊

我们是一个专注于美妆护肤产品的品牌，目前正在寻找优秀的 TikTok 创作者进行合作。

我们看了你的作品，非常喜欢你的内容风格，觉得我们的产品会很适合你的账号和粉丝！

我们希望邀请你加入我们的达人合作计划：

✨ 免费提供产品样品，无需购买
✨ 提供专业视频脚本和拍摄创意
✨ 发布视频即可获得带货佣金
✨ 表现优秀的创作者有机会获得长期合作及更多推广资源

你只需要专注于创作，我们负责产品和内容策划支持！

不知道你是否有兴趣了解一下？期待和你合作！❤️`,
      en: `Hi there! 😊

We're a beauty and skincare brand currently looking for talented TikTok creators to collaborate with!

We came across your content and really love your style. We think our products could be a great fit for you and your audience!

We'd love to invite you to join our creator collaboration program:

✨ Free product samples, no purchase required
✨ Ready-to-use video scripts and creative ideas
✨ Earn commission from every qualifying sale
✨ Opportunities for long-term partnerships and more promotional support

You focus on creating amazing content, and we'll take care of the product and content support!

Would you be interested in learning more? We'd love to work with you! ❤️`,
    },
  ],

  interest: [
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
  ],

  longterm: [
    {
      id: "longterm-creator-partner",
      title: "长期合作：持续共创计划",
      zh: `你的内容风格和粉丝反馈都让我们印象深刻，我们希望把这次合作升级为长期共创伙伴关系 🤝

加入长期合作计划后，你可以获得：

✨ 新品优先体验与定期样品支持
✨ 专属合作佣金与阶段性激励
✨ 重点活动优先邀约和额外推广资源
✨ 一对一内容策划与数据复盘支持

我们相信稳定、真诚的长期合作能让好内容持续产生价值。如果你愿意，我们可以根据你的账号节奏，一起制定接下来的合作计划 ❤️`,
      en: `Your content style and audience response really stood out to us, and we'd love to turn this collaboration into a long-term creative partnership 🤝

As part of our long-term creator program, you'll receive:

✨ Early access to new products and regular sample support
✨ Exclusive collaboration commissions and milestone incentives
✨ Priority invitations to key campaigns and extra promotional support
✨ One-on-one content planning and performance review support

We believe consistent, genuine partnerships help great content create lasting value. If you're interested, we can build the next collaboration plan around your content rhythm ❤️`,
    },
  ],
};
