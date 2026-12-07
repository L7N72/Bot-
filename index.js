const {
    Client,
    GatewayIntentBits,
    Partials,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder,
    ChannelType,
    PermissionsBitField,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages
    ],
    partials: [Partials.Message, Partials.Channel, Partials.GuildMember]
});

const CONFIG = {
    BOT_ID: '1575592315987300372',
    TOKEN: 'MTU3NTU5MjMxNTk4NzMwMDM3Mg.GCAoya.3DFKjK4gvuqsIbSVF8LgkBpd37rqrCGbGCG6Fw',
    PREFIX: '!',
    PANEL_COMMAND_ROLE_ID: '1565113772056776744',
    TICKET_CATEGORY_ID: '1565114578310930493',
    TICKET_STAFF_ROLE_ID: '1565113882832404701',
    PANEL1_STAFF_ROLE_ID: '1565113871075905666',
    PANEL1_GRANT_ROLE_ID: 'REPLACE_PANEL1_GRANT_ROLE_ID',
    ACTIVATION_ROLE_ID: 'REPLACE_ACTIVATION_ROLE_ID',
    EXAM_RESULTS_CHANNEL_ID: '1565114578310930493',
    EXAM_STAFF_ROLE_ID: '1565113882832404701',
    EXAM_ACCEPT_ROLE_ID: '1565114070015680672',
    PANEL_IMAGE_URL: 'https://i.imgur.com/RE6zQKl.jpeg'
};

const PANEL_CONFIGS = {
    panel1: {
        title: "التدكره",
        description: "يـرجى قراءة القوانين قبل فتح التذكرة ",
        buttonRows: [
            [
                {
                    customId: 'ticket_unban',
                    label: 'طلب فك باند',
                    emoji: { id: '1572357754725605376', name: '67', animated: true },
                    style: ButtonStyle.Secondary
                },
                {
                    customId: 'ticket_report',
                    label: 'شكوى على لاعب',
                    emoji: { id: '1572357754725605376', name: '67', animated: true },
                    style: ButtonStyle.Secondary
                },
                {
                    customId: 'ticket_appeal',
                    label: 'اعتراض على باند',
                    emoji: { id: '1572357754725605376', name: '67', animated: true },
                    style: ButtonStyle.Secondary
                }
            ]
        ]
    },
    panel2: {
        title: "التدكره",
        description: "يـرجى قراءة القوانين قبل فتح التذكرة ",
        buttonRows: [
            [
                {
                    customId: 'ticket_support',
                    label: 'الدعم فني',
                    emoji: { id: '1245454758634979460', name: '105', animated: false },
                    style: ButtonStyle.Secondary
                },
                {
                    customId: 'ticket_rank',
                    label: 'طلب رتبه',
                    emoji: '🏷️',
                    style: ButtonStyle.Secondary
                }
            ],
            [
                {
                    customId: 'ticket_compensation',
                    label: 'طلب تعويض',
                    emoji: { id: '1450021029186637835', name: '202', animated: false },
                    style: ButtonStyle.Secondary
                },
                {
                    customId: 'ticket_scenario',
                    label: 'طلب سيناريو',
                    emoji: { id: '1574178378888515755', name: 'emoji_121', animated: false },
                    style: ButtonStyle.Secondary
                }
            ],
            [
                {
                    customId: 'ticket_complain',
                    label: 'شكوى على إداري / رقابي',
                    emoji: { id: '1575939087863513249', name: 'emoji_128', animated: false },
                    style: ButtonStyle.Secondary
                }
            ]
        ]
    },
    panel3: {
        title: "التدكره",
        description: "يـرجى قراءة القوانين قبل فتح التذكرة",
        buttonRows: [
            [
                { customId: 'ticket_inquiry', label: '📋استفسار ومشاكل التفعيل', style: ButtonStyle.Secondary }
            ]
        ]
    },
    panel4: {
        title: "الاختبار الإلكتروني",
        description: "اضغط على الزر لبدء الاختبار الإلكتروني الخاص بالسيرفر في الخاص",
        buttonRows: [
            [
                {
                    customId: 'exam_open_confirm',
                    label: 'الاختبار الإلكتروني',
                    emoji: '📝',
                    style: ButtonStyle.Secondary
                }
            ]
        ]
    }
};

const TICKET_LABELS = {
    ticket_unban: 'فك-باند',
    ticket_report: 'شكوى-لاعب',
    ticket_appeal: 'اعتراض-باند',
    ticket_support: 'دعم-فني',
    ticket_rank: 'طلب-رتبة',
    ticket_compensation: 'طلب-تعويض',
    ticket_scenario: 'طلب-سيناريو',
    ticket_complain: 'شكوى-اداري',
    ticket_inquiry: 'استفسار-تفعيل'
};

const PANEL1_TICKET_BUTTONS = new Set([
    'ticket_unban',
    'ticket_report',
    'ticket_appeal'
]);

const TICKET_CATEGORY_MAP = {
    'فك-باند': '1565114298739593347',
    'شكوى-لاعب': '1565114329056018484',
    'اعتراض-باند': '1565114333116104735',
    'دعم-فني': '1565114248357478561',
    'طلب-رتبة': '1565114251440554126',
    'شكوى-اداري': '1565114255148060732',
    'طلب-تعويض': '1565114341160915014',
    'طلب-سيناريو': '1565114345182994502',
    'استفسار-تفعيل': '1565114289499414678'
};

const TICKET_REQUIRED_ROLE = {
    'فك-باند': CONFIG.PANEL1_STAFF_ROLE_ID,
    'شكوى-لاعب': CONFIG.PANEL1_STAFF_ROLE_ID,
    'اعتراض-باند': CONFIG.PANEL1_STAFF_ROLE_ID,
    'دعم-فني': CONFIG.TICKET_STAFF_ROLE_ID,
    'طلب-رتبة': CONFIG.TICKET_STAFF_ROLE_ID,
    'طلب-تعويض': '1565113859595837490',
    'طلب-سيناريو': '1565113846081781841',
    'شكوى-اداري': '1565113859595837490',
    'استفسار-تفعيل': CONFIG.ACTIVATION_ROLE_ID && !CONFIG.ACTIVATION_ROLE_ID.startsWith('REPLACE_')
        ? CONFIG.ACTIVATION_ROLE_ID
        : CONFIG.TICKET_STAFF_ROLE_ID
};

const EXAM_QUESTIONS = [
    { id: 1, type: 'text', text: '1/12 اكتب يوزرك باللعبة، واكتب اسمك الحقيقي، وعمرك الحقيقي (بالتوفيق)' },
    { id: 2, type: 'choice', text: '2/12 هل يسمح لك قتل مسعف؟', correct: 'لا' },
    { id: 3, type: 'choice', text: '3/12 هل يسمح لك إهانة الجثة؟', correct: 'لا' },
    { id: 4, type: 'choice', text: '4/12 هل يسمح لك الاعتداء على بوت مدني؟', correct: 'لا' },
    { id: 5, type: 'choice', text: '5/12 هل يسمح لك أخذ معلومات من بث أو فيديو يوتيوب؟', correct: 'لا' },
    { id: 6, type: 'choice', text: '6/12 لو شخص قيدك بالكامل، هل تقدر تتكلم بالجوال وتطلب مساعدة؟', correct: 'لا' },
    { id: 7, type: 'choice', text: '7/12 إن رأيت شخص يستعمل ثغرة، التصرف الصحيح تجاهله؟', correct: 'لا' },
    { id: 8, type: 'choice', text: '8/12 هل يسمح لك كمجرم أو مواطن ارتداء لبس عسكري مثل البريهة؟', correct: 'لا' },
    { id: 9, type: 'choice', text: '9/12 في حال كنت في فايت وتواجهت مع ثلاثة هددوك ورفعوا عليك السلاح وأنت معاك سلاح، هل يحق لك تقاوم؟', correct: 'لا' },
    { id: 10, type: 'choice', text: '10/12 هل يسمح استغلال خدمات الجوال (مثل طلب تكسي) بهدف الخطف أو القتل؟', correct: 'نعم' },
    { id: 11, type: 'choice', text: '11/12 هل يسمح لك الكذب داخل الرول؟', correct: 'لا' },
    { id: 12, type: 'choice', text: '12/12 هل يسمح لك مداهمة مقر عصابة أو مركز شرطة من دون إعلان؟', correct: 'لا' }
];

const activeExams = new Map();

function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getTopicData(channel) {
    try {
        return JSON.parse(channel.topic || '{}');
    } catch {
        return {};
    }
}

function canManageThisTicket(member, topicData) {
    if (!member || !member.roles || !member.roles.cache) return false;

    const requiredRoleId = (topicData.type && TICKET_REQUIRED_ROLE[topicData.type]) || CONFIG.TICKET_STAFF_ROLE_ID;
    if (!requiredRoleId || requiredRoleId.startsWith('REPLACE_')) return false;

    return member.roles.cache.has(requiredRoleId);
}

function generateHTMLTranscript(messages, ticketInfo) {
    const messageHtml = messages.map(msg => `
        <div class="message">
            <img src="${escapeHtml(msg.author.avatar)}" alt="Avatar" class="avatar">
            <div class="content">
                <div class="meta">
                    <span class="username">${escapeHtml(msg.author.username)}</span>
                    <span class="timestamp">${escapeHtml(msg.timestamp)}</span>
                </div>
                <div class="text">${escapeHtml(msg.content)}</div>
            </div>
        </div>
    `).join('');

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #1a1a2e; color: #fff; margin: 0; padding: 20px; }
        .container { max-width: 800px; margin: auto; background-color: #16213e; padding: 20px; border-radius: 10px; border: 1px solid #0f3460; }
        .header { border-bottom: 2px solid #0f3460; padding-bottom: 15px; margin-bottom: 20px; }
        .title { color: #4ecca3; font-size: 24px; margin: 0; }
        .server { color: #e94560; font-size: 16px; }
        .info-box { background-color: #0f3460; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-right: 5px solid #4ecca3; }
        .info-row { margin: 8px 0; font-size: 14px; }
        .info-label { font-weight: bold; color: #4ecca3; }
        .reason-box { background-color: #7a1d25; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-right: 5px solid #e94560; }
        .reason-label { font-weight: bold; color: #ffadad; display: block; margin-bottom: 5px; }
        .message { display: flex; margin-bottom: 15px; padding: 10px; border-radius: 5px; background-color: #1a1a2e; }
        .avatar { width: 40px; height: 40px; border-radius: 50%; margin-left: 15px; }
        .username { font-weight: bold; color: #4ecca3; margin-left: 10px; }
        .timestamp { color: #888; font-size: 12px; }
        .text { margin-top: 5px; color: #e1e1e1; white-space: pre-wrap; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="title">سجل التذكرة #${escapeHtml(ticketInfo.id)}</h1>
            <div class="server">السيرفر: ${escapeHtml(ticketInfo.serverName)}</div>
        </div>
        <div class="info-box">
            <div class="info-row"><span class="info-label">رقم التذكرة:</span> ${escapeHtml(ticketInfo.id)}</div>
            <div class="info-row"><span class="info-label">صاحب التذكرة:</span> ${escapeHtml(ticketInfo.owner)}</div>
            <div class="info-row"><span class="info-label">المستلم:</span> ${escapeHtml(ticketInfo.claimer || 'غير مستلمة')}</div>
            <div class="info-row"><span class="info-label">تم الإغلاق بواسطة:</span> ${escapeHtml(ticketInfo.closer)}</div>
            <div class="info-row"><span class="info-label">تاريخ الإغلاق:</span> ${escapeHtml(ticketInfo.closeDate)}</div>
        </div>
        <div class="reason-box">
            <span class="reason-label">سبب الإغلاق:</span>
            <div>${escapeHtml(ticketInfo.closeReason)}</div>
        </div>
        <div class="messages">${messageHtml}</div>
    </div>
</body>
</html>`;
}

async function sendExamQuestion(user, stepIndex) {
    const q = EXAM_QUESTIONS[stepIndex];
    if (!q) return;

    const cancelRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId('exam_cancel_active')
            .setLabel('إلغاء الاختبار')
            .setStyle(ButtonStyle.Danger)
    );

    if (q.type === 'text') {
        const embed = new EmbedBuilder()
            .setColor('#2f3136')
            .setTitle('📝 الاختبار الإلكتروني')
            .setDescription(`${q.text}\n\nاكتب إجابتك في رسالة هنا في الخاص.`);
        await user.send({ embeds: [embed], components: [cancelRow] });
    } else {
        const embed = new EmbedBuilder()
            .setColor('#2f3136')
            .setTitle('📝 الاختبار الإلكتروني')
            .setDescription(q.text);

        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId(`exam_select_${q.id}`)
            .setPlaceholder('اختر إجابتك...')
            .setMinValues(1)
            .setMaxValues(1)
            .addOptions(
                new StringSelectMenuOptionBuilder().setLabel('نعم').setValue('نعم'),
                new StringSelectMenuOptionBuilder().setLabel('لا').setValue('لا')
            );

        const selectRow = new ActionRowBuilder().addComponents(selectMenu);

        await user.send({ embeds: [embed], components: [selectRow, cancelRow] });
    }
}

async function submitExamApplication(userId, guildId, session) {
    const guild = await client.guilds.fetch(guildId).catch(() => null);
    const resultsChannel = guild
        ? await guild.channels.fetch(CONFIG.EXAM_RESULTS_CHANNEL_ID).catch(() => null)
        : await client.channels.fetch(CONFIG.EXAM_RESULTS_CHANNEL_ID).catch(() => null);

    const applicantUser = await client.users.fetch(userId).catch(() => null);
    const applicantTag = applicantUser ? applicantUser.tag : `User (${userId})`;

    let correctCount = 0;
    const totalChoiceQuestions = EXAM_QUESTIONS.filter(q => q.type === 'choice').length;

    const answersLines = session.answers.map(item => {
        if (item.type === 'text') {
            return `**س${item.id} (نصي):** ${item.answer}`;
        }
        const isRight = item.answer === item.correct;
        if (isRight) correctCount++;
        return `**س${item.id}:** ${item.answer} ${isRight ? '✅' : '❌'}`;
    });

    const embed = new EmbedBuilder()
        .setColor(correctCount >= 9 ? '#2ecc71' : '#e74c3c')
        .setTitle('📋 نموذج اختبار إلكتروني جديد')
        .setThumbnail(applicantUser ? applicantUser.displayAvatarURL() : null)
        .addFields(
            { name: '👤 معلومات المتقدم', value: `المستخدم: <@${userId}>\nالاسم: ${applicantTag}\nالآيدي: \`${userId}\``, inline: false },
            { name: '📝 الإجابات', value: answersLines.join('\n').slice(0, 1024) || 'لا توجد إجابات', inline: false },
            { name: '📊 النتيجة النهائية', value: `**${correctCount} / ${totalChoiceQuestions}**`, inline: false }
        )
        .setTimestamp();

    const actionRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId(`exam_accept_${userId}_${guildId}`)
            .setLabel('قبول')
            .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
            .setCustomId(`exam_reject_${userId}_${guildId}`)
            .setLabel('رفض')
            .setStyle(ButtonStyle.Danger)
    );

    if (resultsChannel) {
        const examStaffMention = CONFIG.EXAM_STAFF_ROLE_ID && !CONFIG.EXAM_STAFF_ROLE_ID.startsWith('REPLACE_')
            ? `<@&${CONFIG.EXAM_STAFF_ROLE_ID}>`
            : '';
        await resultsChannel.send({
            content: examStaffMention || undefined,
            embeds: [embed],
            components: [actionRow]
        }).catch(() => {});
    }

    if (applicantUser) {
        const submitEmbed = new EmbedBuilder()
            .setColor('#3498db')
            .setTitle('تم تقديم الاختبار')
            .setDescription('تم إرسال نموذج الاختبار الإلكتروني الخاص بك إلى الإدارة للمراجعة.');
        await applicantUser.send({ embeds: [submitEmbed] }).catch(() => {});
    }
}

client.once('clientReady', async () => {
    console.log(`Select Menu Exam System ready as ${client.user.tag}`);
    await client.guilds.fetch().catch(() => {});
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (!message.guild && message.channel.type === ChannelType.DM) {
        const session = activeExams.get(message.author.id);
        if (session && !session.completed) {
            const currentQ = EXAM_QUESTIONS[session.step];
            if (currentQ && currentQ.type === 'text') {
                session.answers.push({
                    id: currentQ.id,
                    type: 'text',
                    answer: message.content.trim()
                });
                session.step++;

                if (session.step < EXAM_QUESTIONS.length) {
                    await sendExamQuestion(message.author, session.step);
                } else {
                    session.completed = true;
                    const guildId = session.guildId;
                    activeExams.delete(message.author.id);
                    await submitExamApplication(message.author.id, guildId, session);
                }
            }
        }
        return;
    }

    if (!message.guild) return;

    const args = message.content.trim().split(/\s+/);
    const command = args[0].toLowerCase();

    if (command.startsWith(CONFIG.PREFIX)) {
        const panelKey = command.replace(CONFIG.PREFIX, '');
        if (PANEL_CONFIGS[panelKey]) {
            const hasPanelRole = message.member &&
                message.member.roles &&
                message.member.roles.cache.has(CONFIG.PANEL_COMMAND_ROLE_ID);

            if (!hasPanelRole) {
                return message.reply('ليس لك صلاحية استخدام هذا الأمر.');
            }

            const pConfig = PANEL_CONFIGS[panelKey];
            const embed = new EmbedBuilder()
                .setColor('#2f3136')
                .setTitle(pConfig.title)
                .setDescription(pConfig.description)
                .setImage(CONFIG.PANEL_IMAGE_URL);

            const actionRows = pConfig.buttonRows.map(rowButtons => {
                const row = new ActionRowBuilder();
                rowButtons.forEach(btn => {
                    const buttonBuilder = new ButtonBuilder()
                        .setCustomId(btn.customId)
                        .setStyle(btn.style);

                    if (btn.emoji) {
                        buttonBuilder.setEmoji(btn.emoji);
                    }
                    if (btn.label) {
                        buttonBuilder.setLabel(btn.label);
                    }

                    row.addComponents(buttonBuilder);
                });
                return row;
            });

            await message.channel.send({ embeds: [embed], components: actionRows });
        }
    }
});

client.on('interactionCreate', async (interaction) => {
    if (interaction.isButton()) {
        try {
            if (interaction.customId === 'exam_cancel_active') {
                activeExams.delete(interaction.user.id);
                return interaction.update({ content: '❌ تم إلغاء الاختبار الإلكتروني بنجاح.', embeds: [], components: [] });
            }

            if (interaction.customId === 'exam_open_confirm') {
                if (activeExams.has(interaction.user.id)) {
                    return interaction.reply({
                        content: '⚠️ لديك اختبار إلكتروني جارٍ بالفعل في الخاص.',
                        ephemeral: true
                    });
                }

                const confirmEmbed = new EmbedBuilder()
                    .setColor('#f39c12')
                    .setTitle('⚠️ تنبيه بخصوص الاختبار')
                    .setDescription('هل أنت متأكد من رغبتك في بدء الاختبار الإلكتروني الآن؟');

                const confirmRow = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setCustomId(`exam_confirm_yes_${interaction.guild.id}`)
                        .setLabel('نعم، أبدأ')
                        .setStyle(ButtonStyle.Success),
                    new ButtonBuilder()
                        .setCustomId('exam_confirm_no')
                        .setLabel('إلغاء')
                        .setStyle(ButtonStyle.Secondary)
                );

                return interaction.reply({
                    embeds: [confirmEmbed],
                    components: [confirmRow],
                    ephemeral: true
                });
            }

            if (interaction.customId === 'exam_confirm_no') {
                return interaction.update({
                    content: '❌ تم إلغاء بدء الاختبار الإلكتروني.',
                    embeds: [],
                    components: []
                });
            }

            if (interaction.customId.startsWith('exam_confirm_yes_')) {
                const guildId = interaction.customId.replace('exam_confirm_yes_', '');
                await interaction.deferUpdate();

                if (activeExams.has(interaction.user.id)) {
                    return interaction.followUp({
                        content: '⚠️ لديك اختبار إلكتروني جارٍ بالفعل في الخاص.',
                        ephemeral: true
                    });
                }

                try {
                    const session = {
                        guildId,
                        step: 0,
                        answers: [],
                        completed: false
                    };
                    activeExams.set(interaction.user.id, session);
                    await sendExamQuestion(interaction.user, 0);

                    return interaction.followUp({
                        content: '📩 تم إرسال أسئلة الاختبار الإلكتروني إلى رسائلك الخاصة.',
                        ephemeral: true
                    });
                } catch (err) {
                    activeExams.delete(interaction.user.id);
                    return interaction.followUp({
                        content: '❌ تعذر إرسال الرسالة الخاصة؛ يرجى فتح الرسائل الخاصة (DMs) في إعدادات السيرفر ثم المحاولة مرة أخرى.',
                        ephemeral: true
                    });
                }
            }

            if (interaction.customId.startsWith('exam_accept_') || interaction.customId.startsWith('exam_reject_')) {
                const isAdminStaff = interaction.member && interaction.member.roles && interaction.member.roles.cache.has(CONFIG.EXAM_STAFF_ROLE_ID);
                if (!isAdminStaff) {
                    return interaction.reply({
                        content: 'ليس لك صلاحية استخدام الزر',
                        ephemeral: true
                    });
                }

                const isAccept = interaction.customId.startsWith('exam_accept_');
                const rawSuffix = interaction.customId.replace(isAccept ? 'exam_accept_' : 'exam_reject_', '');
                const [applicantId, guildId] = rawSuffix.split('_');

                if (isAccept) {
                    await interaction.deferUpdate();

                    let roleAssigned = false;
                    let roleErrorMsg = '';
                    const targetGuild = await client.guilds.fetch(guildId).catch(() => interaction.guild);
                    if (targetGuild && CONFIG.EXAM_ACCEPT_ROLE_ID) {
                        const targetMember = await targetGuild.members.fetch(applicantId).catch(() => null);
                        if (targetMember) {
                            await targetMember.roles.add(CONFIG.EXAM_ACCEPT_ROLE_ID)
                                .then(() => { roleAssigned = true; })
                                .catch((err) => {
                                    console.error('Error assigning exam accept role:', err);
                                    roleErrorMsg = '\n⚠️ تعذر إعطاء رتبة القبول تلقائياً، تأكد من صلاحية Manage Roles ورفع رتبة البوت فوق رتبة القبول.';
                                });
                        }
                    }

                    const applicantUser = await client.users.fetch(applicantId).catch(() => null);
                    if (applicantUser) {
                        const acceptEmbed = new EmbedBuilder()
                            .setColor('#2ecc71')
                            .setTitle('🎉 قبول الاختبار الإلكتروني')
                            .setDescription('تم قبول نموذجك للاختبار الإلكتروني بنجاح وتم منحك الرتبة!')
                            .addFields({ name: 'المسؤول المراجع', value: `<@${interaction.user.id}>` })
                            .setTimestamp();

                        await applicantUser.send({ embeds: [acceptEmbed] }).catch(() => {});
                    }

                    const updatedEmbed = EmbedBuilder.from(interaction.message.embeds[0])
                        .setColor('#2ecc71')
                        .addFields({
                            name: '✅ حالة المراجعة',
                            value: `تم القبول بواسطة: <@${interaction.user.id}>${roleAssigned ? `\nتم إعطاء الرتبة <@&${CONFIG.EXAM_ACCEPT_ROLE_ID}>` : roleErrorMsg}`
                        });

                    await interaction.message.edit({ embeds: [updatedEmbed], components: [] }).catch(() => {});
                    return;
                } else {
                    const rejectModal = new ModalBuilder()
                        .setCustomId(`exam_reject_modal_${applicantId}_${guildId}_${interaction.message.id}`)
                        .setTitle('سبب رفض الاختبار الإلكتروني');

                    const reasonInput = new TextInputBuilder()
                        .setCustomId('exam_reject_reason')
                        .setLabel('سبب الرفض (مطلوب)')
                        .setStyle(TextInputStyle.Paragraph)
                        .setRequired(true);

                    rejectModal.addComponents(new ActionRowBuilder().addComponents(reasonInput));
                    return interaction.showModal(rejectModal);
                }
            }

            if (TICKET_LABELS[interaction.customId]) {
                await interaction.deferReply({ ephemeral: true });

                const guild = await interaction.guild.fetch().catch(() => interaction.guild);
                const typeLabel = TICKET_LABELS[interaction.customId];

                await guild.channels.fetch().catch(() => {});
                const existingChannel = guild.channels.cache.find(c => {
                    const topic = getTopicData(c);
                    return topic.ownerId === interaction.user.id;
                });

                if (existingChannel) {
                    return interaction.editReply({ content: `لا يمكنك فتح تذكرة، لديك واحدة بالفعل: ${existingChannel}` });
                }

                let panelRoleStatus = '';
                if (
                    PANEL1_TICKET_BUTTONS.has(interaction.customId) &&
                    CONFIG.PANEL1_GRANT_ROLE_ID &&
                    !CONFIG.PANEL1_GRANT_ROLE_ID.startsWith('REPLACE_')
                ) {
                    const openerMember = interaction.member || await guild.members.fetch(interaction.user.id).catch(() => null);
                    if (openerMember) {
                        await openerMember.roles.add(CONFIG.PANEL1_GRANT_ROLE_ID)
                            .then(() => {
                                panelRoleStatus = `\nتم منحك الرتبة <@&${CONFIG.PANEL1_GRANT_ROLE_ID}>.`;
                            })
                            .catch((err) => {
                                console.error('Error assigning panel1 grant role:', err);
                                panelRoleStatus = '\n⚠️ تعذر منح رتبة اللوحة تلقائياً، تأكد من صلاحية Manage Roles ورفع رتبة البوت فوق الرتبة.';
                            });
                    }
                }

                const ticketNumber = Math.floor(10000 + Math.random() * 90000);
                const channelName = `ticket-${ticketNumber}`;

                const overwrites = [
                    { id: guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
                    {
                        id: interaction.user.id,
                        allow: [
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages,
                            PermissionsBitField.Flags.ReadMessageHistory,
                            PermissionsBitField.Flags.AttachFiles,
                            PermissionsBitField.Flags.EmbedLinks
                        ]
                    },
                    {
                        id: client.user.id,
                        allow: [
                            PermissionsBitField.Flags.ViewChannel,
                            PermissionsBitField.Flags.SendMessages,
                            PermissionsBitField.Flags.ManageChannels,
                            PermissionsBitField.Flags.ReadMessageHistory,
                            PermissionsBitField.Flags.EmbedLinks
                        ]
                    }
                ];

                const targetRoleId = TICKET_REQUIRED_ROLE[typeLabel] || CONFIG.TICKET_STAFF_ROLE_ID;
                let staffRole = null;
                if (targetRoleId && !targetRoleId.startsWith('REPLACE_')) {
                    staffRole = await guild.roles.fetch(targetRoleId).catch(() => null);
                    if (staffRole) {
                        overwrites.push({
                            id: staffRole.id,
                            allow: [
                                PermissionsBitField.Flags.ViewChannel,
                                PermissionsBitField.Flags.SendMessages,
                                PermissionsBitField.Flags.ReadMessageHistory,
                                PermissionsBitField.Flags.AttachFiles,
                                PermissionsBitField.Flags.EmbedLinks
                            ]
                        });
                    }
                }

                const desiredCategoryId = TICKET_CATEGORY_MAP[typeLabel] || CONFIG.TICKET_CATEGORY_ID;

                const categoryChannel = desiredCategoryId
                    ? await guild.channels.fetch(desiredCategoryId).catch(() => null)
                    : null;

                const validParentId = (categoryChannel && categoryChannel.type === ChannelType.GuildCategory)
                    ? categoryChannel.id
                    : undefined;

                let ticketChannel = null;
                try {
                    ticketChannel = await guild.channels.create({
                        name: channelName,
                        type: ChannelType.GuildText,
                        parent: validParentId,
                        permissionOverwrites: overwrites
                    });
                } catch (err) {
                    console.error('Error creating channel with parent:', err);
                    if (validParentId) {
                        try {
                            ticketChannel = await guild.channels.create({
                                name: channelName,
                                type: ChannelType.GuildText,
                                permissionOverwrites: overwrites
                            });
                        } catch (fallbackErr) {
                            console.error('Fallback channel creation also failed:', fallbackErr);
                        }
                    }
                }

                if (!ticketChannel) {
                    return interaction.editReply({
                        content: `حدث خطأ أثناء إنشاء روم التذكرة. تأكد من صلاحية Manage Channels للبوت وصحة آيدي الكاتيجوري.${panelRoleStatus}`
                    });
                }

                await ticketChannel.setTopic(JSON.stringify({
                    ownerId: interaction.user.id,
                    ownerName: interaction.user.username,
                    number: ticketNumber,
                    type: typeLabel
                })).catch(() => {});

                const welcomeEmbed = new EmbedBuilder()
                    .setColor('#2f3136')
                    .setTitle('معلومات التذكرة')
                    .setDescription('يرجى انتظار رد الإدارة وعدم الإزعاج.')
                    .addFields(
                        { name: 'صاحب التذكرة', value: `${interaction.user}`, inline: true },
                        { name: 'روم التذكرة', value: `${ticketNumber}`, inline: true }
                    );

                const controlsRow = new ActionRowBuilder().addComponents(
                    new ButtonBuilder().setCustomId('claim_ticket').setLabel('استلام').setStyle(ButtonStyle.Success).setEmoji('✅'),
                    new ButtonBuilder().setCustomId('unclaim_ticket').setLabel('إلغاء الاستلام').setStyle(ButtonStyle.Secondary).setEmoji('❌'),
                    new ButtonBuilder().setCustomId('ticket_settings_menu').setLabel('إعدادات التذكرة').setStyle(ButtonStyle.Secondary).setEmoji('⚙️')
                );

                const mentionText = staffRole ? `<@&${staffRole.id}>` : '';
                await ticketChannel.send({ content: `${mentionText} ${interaction.user}`.trim(), embeds: [welcomeEmbed], components: [controlsRow] }).catch(() => {});
                return interaction.editReply({ content: `تم إنشاء تذكرتك بنجاح: ${ticketChannel}${panelRoleStatus}` });
            }

            const topicData = getTopicData(interaction.channel);
            const hasRoleAccess = canManageThisTicket(interaction.member, topicData);

            if (interaction.customId === 'ticket_settings_menu') {
                if (!hasRoleAccess) {
                    return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
                }
                const settingsRow = new ActionRowBuilder().addComponents(
                    new ButtonBuilder().setCustomId('summon_member_modal').setLabel('استدعاء العضو').setStyle(ButtonStyle.Secondary).setEmoji('📢'),
                    new ButtonBuilder().setCustomId('close_ticket_init').setLabel('إغلاق التذكرة').setStyle(ButtonStyle.Secondary).setEmoji('🔒')
                );
                return interaction.reply({ content: '**قائمة إعدادات التذكرة:**', components: [settingsRow], ephemeral: true });
            }

            if (interaction.customId === 'summon_member_modal') {
                if (!hasRoleAccess) return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
                const modal = new ModalBuilder().setTitle('استدعاء عضو للتذكرة').setCustomId('summon_modal');
                const reasonInput = new TextInputBuilder().setCustomId('summon_reason').setLabel('سبب الاستدعاء').setStyle(TextInputStyle.Paragraph).setRequired(true);
                modal.addComponents(new ActionRowBuilder().addComponents(reasonInput));
                return interaction.showModal(modal);
            }

            if (interaction.customId === 'claim_ticket') {
                if (!hasRoleAccess) {
                    return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
                }

                if (topicData.claimerId) {
                    return interaction.reply({
                        content: `هذه التذكرة مستلمة بالفعل بواسطة <@${topicData.claimerId}>.`,
                        ephemeral: true
                    });
                }

                topicData.claimerId = interaction.user.id;
                topicData.claimerName = interaction.member.displayName;
                await interaction.channel.setTopic(JSON.stringify(topicData));

                const embed = new EmbedBuilder()
                    .setColor('#2f3136')
                    .setTitle('تم استلام التذكرة')
                    .setDescription(`تم استلام التذكرة بواسطة: ${interaction.user}`);
                return interaction.reply({ embeds: [embed] });
            }

            if (interaction.customId === 'unclaim_ticket') {
                if (!hasRoleAccess) {
                    return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
                }

                if (!topicData.claimerId) {
                    return interaction.reply({ content: 'التذكرة غير مستلمة حالياً.', ephemeral: true });
                }

                if (topicData.claimerId !== interaction.user.id) {
                    return interaction.reply({
                        content: `لا يمكنك إلغاء الاستلام؛ التذكرة مستلمة بواسطة <@${topicData.claimerId}>.`,
                        ephemeral: true
                    });
                }

                delete topicData.claimerId;
                delete topicData.claimerName;
                await interaction.channel.setTopic(JSON.stringify(topicData));

                const embed = new EmbedBuilder()
                    .setColor('#2f3136')
                    .setTitle('إلغاء استلام التذكرة')
                    .setDescription(`تم إلغاء استلام التذكرة بواسطة: ${interaction.user}`);
                return interaction.reply({ embeds: [embed] });
            }

            if (interaction.customId === 'close_ticket_init') {
                if (!hasRoleAccess) return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
                const modal = new ModalBuilder().setTitle('إغلاق التذكرة').setCustomId('close_reason_modal');
                const reasonInput = new TextInputBuilder().setCustomId('close_reason').setLabel('سبب الإغلاق').setStyle(TextInputStyle.Paragraph).setRequired(true);
                modal.addComponents(new ActionRowBuilder().addComponents(reasonInput));
                return interaction.showModal(modal);
            }
        } catch (err) {
            console.error('Error handling button interaction:', err);
        }
        return;
    }

    if (interaction.isStringSelectMenu()) {
        try {
            if (interaction.customId.startsWith('exam_select_')) {
                const questionId = Number(interaction.customId.replace('exam_select_', ''));
                const chosenAnswer = interaction.values[0];

                const session = activeExams.get(interaction.user.id);
                if (!session || session.completed) {
                    return interaction.reply({
                        content: '⚠️ انتهت صلاحية هذا السؤال أو الاختبار.',
                        ephemeral: true
                    });
                }

                const currentQ = EXAM_QUESTIONS[session.step];
                if (!currentQ || currentQ.id !== questionId) {
                    return interaction.reply({
                        content: '⚠️ هذا السؤال ليس السؤال الحالي.',
                        ephemeral: true
                    });
                }

                session.answers.push({
                    id: currentQ.id,
                    type: 'choice',
                    answer: chosenAnswer,
                    correct: currentQ.correct
                });
                session.step++;

                const updateEmbed = EmbedBuilder.from(interaction.message.embeds[0])
                    .setDescription(`~~${currentQ.text}~~\n\n✅ تم تسجيل إجابتك: **${chosenAnswer}**`);

                await interaction.update({
                    embeds: [updateEmbed],
                    components: []
                });

                if (session.step < EXAM_QUESTIONS.length) {
                    await sendExamQuestion(interaction.user, session.step);
                } else {
                    session.completed = true;
                    const guildId = session.guildId;
                    activeExams.delete(interaction.user.id);
                    await submitExamApplication(interaction.user.id, guildId, session);
                }
            }
        } catch (err) {
            console.error('Error handling select menu:', err);
        }
        return;
    }

    if (interaction.isModalSubmit()) {
        if (interaction.customId.startsWith('exam_reject_modal_')) {
            const isAdminStaff = interaction.member && interaction.member.roles && interaction.member.roles.cache.has(CONFIG.EXAM_STAFF_ROLE_ID);
            if (!isAdminStaff) {
                return interaction.reply({
                    content: 'ليس لك صلاحية استخدام الزر',
                    ephemeral: true
                });
            }

            const reason = interaction.fields.getTextInputValue('exam_reject_reason').trim();
            if (!reason) {
                return interaction.reply({
                    content: 'يجب كتابة سبب الرفض.',
                    ephemeral: true
                });
            }

            const rawSuffix = interaction.customId.replace('exam_reject_modal_', '');
            const [applicantId, guildId, messageId] = rawSuffix.split('_');

            await interaction.deferReply({ ephemeral: true });

            const applicantUser = await client.users.fetch(applicantId).catch(() => null);
            if (applicantUser) {
                const rejectEmbed = new EmbedBuilder()
                    .setColor('#e74c3c')
                    .setTitle('❌ رفض الاختبار الإلكتروني')
                    .setDescription('نأسف، تم رفض نموذج الاختبار الخاص بك.')
                    .addFields(
                        { name: 'السبب', value: reason },
                        { name: 'المسؤول المراجع', value: `<@${interaction.user.id}>` }
                    )
                    .setTimestamp();

                await applicantUser.send({ embeds: [rejectEmbed] }).catch(() => {});
            }

            const targetChannel = await client.channels.fetch(CONFIG.EXAM_RESULTS_CHANNEL_ID).catch(() => null);
            const targetMsg = targetChannel && messageId
                ? await targetChannel.messages.fetch(messageId).catch(() => null)
                : null;

            if (targetMsg && targetMsg.embeds[0]) {
                const updatedEmbed = EmbedBuilder.from(targetMsg.embeds[0])
                    .setColor('#e74c3c')
                    .addFields({
                        name: '❌ حالة المراجعة',
                        value: `تم الرفض بواسطة: <@${interaction.user.id}>\nالسبب: ${reason}`
                    });

                await targetMsg.edit({ embeds: [updatedEmbed], components: [] }).catch(() => {});
            }

            return interaction.editReply({ content: 'تم رفض النموذج وإرسال السبب للمتقدم.' });
        }

        if (interaction.customId === 'summon_modal') {
            const topicData = getTopicData(interaction.channel);
            if (!canManageThisTicket(interaction.member, topicData)) {
                return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
            }

            const reason = interaction.fields.getTextInputValue('summon_reason');
            const ticketOwnerId = topicData.ownerId;

            if (ticketOwnerId) {
                try {
                    const member = await interaction.guild.members.fetch(ticketOwnerId);
                    const dmEmbed = new EmbedBuilder()
                        .setColor('#2f3136')
                        .setTitle('استدعاء في تذكرة')
                        .setDescription(`تم استدعاؤك في التذكرة الخاصة بك.\nالروم: ${interaction.channel}\n\nالسبب: ${reason}`);
                    await member.send({ embeds: [dmEmbed] });
                    return interaction.reply({ content: `تم إرسال طلب الاستدعاء للعضو بنجاح.`, ephemeral: true });
                } catch (e) {
                    return interaction.reply({ content: 'تعذر إرسال الرسالة الخاصة للعضو.', ephemeral: true });
                }
            }
            return interaction.reply({ content: 'لم يتم العثور على صاحب التذكرة.', ephemeral: true });
        }

        if (interaction.customId === 'close_reason_modal') {
            const topicData = getTopicData(interaction.channel);
            if (!canManageThisTicket(interaction.member, topicData)) {
                return interaction.reply({ content: 'ليس لك صلاحية استخدام الزر', ephemeral: true });
            }

            const reason = interaction.fields.getTextInputValue('close_reason');
            await interaction.deferReply();

            const ticketOwnerId = topicData.ownerId || null;
            const ticketOwnerName = topicData.ownerName || 'غير معروف';
            const claimerName = topicData.claimerName || 'غير مستلمة';

            const fetchedMessages = await interaction.channel.messages.fetch({ limit: 100 });
            const messages = fetchedMessages.reverse().map(m => ({
                author: { username: m.author.username, avatar: m.author.displayAvatarURL() },
                content: m.content || '[رسالة تحتوي على ملف]',
                timestamp: m.createdAt.toLocaleString('ar-SA')
            }));

            const ticketInfo = {
                id: interaction.channel.name,
                serverName: `${interaction.guild.name}`,
                owner: ticketOwnerName,
                claimer: claimerName,
                closer: interaction.member.displayName,
                closeDate: new Date().toLocaleString('ar-SA'),
                closeReason: reason
            };

            const htmlContent = generateHTMLTranscript(messages, ticketInfo);
            const buffer = Buffer.from(htmlContent, 'utf-8');

            if (ticketOwnerId) {
                try {
                    const member = await interaction.guild.members.fetch(ticketOwnerId);
                    const dmEmbed = new EmbedBuilder()
                        .setColor('#2f3136')
                        .setTitle('معلومات التذكرة المغلقة')
                        .addFields(
                            { name: 'روم التذكرة', value: `${ticketInfo.id}`, inline: true },
                            { name: 'السيرفر', value: ticketInfo.serverName, inline: true },
                            { name: 'المستلم', value: ticketInfo.claimer, inline: true },
                            { name: 'أغلقت بواسطة', value: ticketInfo.closer, inline: true },
                            { name: 'السبب', value: ticketInfo.closeReason, inline: false }
                        )
                        .setTimestamp();

                    await member.send({ embeds: [dmEmbed], files: [{ attachment: buffer, name: `ticket-${ticketInfo.id}.html` }] });
                } catch (e) {}
            }

            await interaction.followUp('سيتم حذف التذكرة...');
            return setTimeout(() => interaction.channel.delete().catch(() => null), 3000);
        }
    }
});

client.login(CONFIG.TOKEN);
