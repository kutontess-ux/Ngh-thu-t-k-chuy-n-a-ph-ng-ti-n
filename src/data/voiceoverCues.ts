import type { TimedCue } from '../components/TimedTypewriterText';
import type { TimelineStep } from '../hooks/useSyncedTimeline';

/* ==================== Chương 2 ==================== */

export const CH2_2_0_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-0-road.m4a',
    clipStart: 0.8,
    clipEnd: 24.5,
    fallbackDuration: 23.7,
  },
];

export const CH2_2_0_CUES: readonly TimedCue[] = [
  {
    text: 'Tháng Bảy năm 1968. Truông Bồn vắt ngang con đường chiến lược 15A, nơi ngày đêm những đoàn xe từ hậu phương nối đuôi nhau chở hàng chi viện cho miền Nam.',
    startSec: 0.1,
    endSec: 10.6,
  },
  {
    text: 'Ở đây hiếm có được một đêm ngủ yên.',
    startSec: 10.8,
    endSec: 13.8,
  },
  {
    text: 'Mặt đường chằng chịt hố bom, cây cối hai bên xơ xác, mùi khói bom còn vương đặc trong không khí, đất đỏ bám dày trên những vạt lá.',
    startSec: 14.0,
    endSec: 23.5,
  },
];

export const CH2_2_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-1-an-notebook.m4a',
    clipStart: 0.8,
    clipEnd: 26.2,
    fallbackDuration: 25.4,
  },
];

export const CH2_2_1_CUES: readonly TimedCue[] = [
  {
    text: 'An vừa tròn hai mươi tuổi.',
    startSec: 0.1,
    endSec: 2.4,
  },
  {
    text: 'Trước ngày khoác lên mình chiếc áo thanh niên xung phong, o vẫn là cô gái quen với những mùa gặt và những câu ví, câu giặm theo mẹ trên cánh đồng quê.',
    startSec: 2.5,
    endSec: 10.6,
  },
  {
    text: 'Ngày rời nhà, mẹ dúi vào tay con gái một cuốn vở nhỏ, dặn có rảnh thì viết thư về.',
    startSec: 10.8,
    endSec: 18.0,
  },
  {
    text: 'Cuốn vở ấy theo An đến Truông Bồn, nằm gọn trong chiếc túi vải đã bạc màu cùng mấy món đồ dùng ít ỏi.',
    startSec: 18.2,
    endSec: 25.2,
  },
];

export const CH2_2_2A_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-2-night-and-truck.m4a',
    clipStart: 0.8,
    clipEnd: 13.1,
    fallbackDuration: 12.3,
  },
];

export const CH2_2_2A_CUES: readonly TimedCue[] = [
  {
    text: 'Một đêm tháng Bảy, tiểu đội của o An đang hối hả sửa lại đoạn đường vừa bị bom cày xới.',
    startSec: 0.1,
    endSec: 6.0,
  },
  {
    text: 'Cuốc, xẻng chuyền qua những bàn tay đã chai sần, đứa nào đứa nấy mặt mũi lấm lem đất đỏ.',
    startSec: 6.2,
    endSec: 12.1,
  },
];

export const CH2_2_2B_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-2-night-and-truck.m4a',
    clipStart: 13.1,
    clipEnd: 28.8,
    fallbackDuration: 15.7,
  },
];

export const CH2_2_2B_CUES: readonly TimedCue[] = [
  {
    text: 'Bỗng từ phía dốc cao, một chiếc xe tải quân sự phủ đầy lá ngụy trang trờ tới.',
    startSec: 0.1,
    endSec: 5.8,
  },
  {
    text: 'Mặt đường còn lầy lội sau trận mưa, bánh sau chiếc xe bất chợt sa sụp xuống một vũng đất mềm, rú ga chật vật mãi vẫn không nhúc nhích được.',
    startSec: 6.0,
    endSec: 15.4,
  },
];

export const CH2_2_3_STEPS: readonly TimelineStep[] = [
  { fallbackDuration: 3.4 },
  { fallbackDuration: 2.6 },
  {
    src: 'assets/audio/ch2-2-3-push-truck.m4a',
    clipStart: 0.8,
    clipEnd: 13.8,
    fallbackDuration: 13.0,
  },
];

export const CH2_2_3_MINH_BUBBLE_CUES: readonly TimedCue[] = [
  {
    text: '— Mấy o ơi, giúp tui một tay với, hàng vào mặt trận gấp lắm\u00A0rồi!',
    startSec: 0.1,
    endSec: 3.0,
  },
];

export const CH2_2_3_AN_BUBBLE_CUES: readonly TimedCue[] = [
  {
    text: '— Chị em ơi, lại giúp anh lái xe một\u00A0tay!',
    startSec: 0.1,
    endSec: 2.2,
  },
];

export const CH2_2_3_NARRATE_CUES: readonly TimedCue[] = [
  {
    text: 'Tiếng hô “Một, hai, ba… dô!” vang lên giữa đêm lầy lội.',
    startSec: 0.1,
    endSec: 5.2,
  },
  {
    text: 'Sau một hồi chật vật, chiếc xe cũng trở lại được mặt đường.',
    startSec: 5.3,
    endSec: 9.1,
  },
  {
    text: 'Người lái xe thở phào, lấy chiếc khăn vải lau vội mồ hôi trên trán:',
    startSec: 9.2,
    endSec: 12.8,
  },
];

export const CH2_2_4_STEPS: readonly TimelineStep[] = [
  { fallbackDuration: 3.2 },
  {
    src: 'assets/audio/ch2-2-4-an-name.m4a',
    clipStart: 0.8,
    clipEnd: 5.8,
    fallbackDuration: 5.0,
  },
  { fallbackDuration: 2.4 },
  {
    src: 'assets/audio/ch2-2-4-minh-kept-word.m4a',
    clipStart: 0.8,
    clipEnd: 19.8,
    fallbackDuration: 19.0,
  },
];

export const CH2_2_4_MINH_1_CUES: readonly TimedCue[] = [
  {
    text: '— May có mấy o, không thì tui còn nằm đây dài dài! Tui tên Minh. Còn o tên\u00A0chi?',
    startSec: 0.1,
    endSec: 2.9,
  },
];

export const CH2_2_4_AN_CUES: readonly TimedCue[] = [
  {
    text: '— Em tên An. Anh đi cẩn thận nghe. Lần sau mắc lại chỗ ni là bọn em bắt đền\u00A0đó!',
    startSec: 0.1,
    endSec: 4.8,
  },
];

export const CH2_2_4_MINH_2_CUES: readonly TimedCue[] = [
  {
    text: '— Bữa mô quay ra, tui lại ghé thăm mấy\u00A0o!',
    startSec: 0.1,
    endSec: 2.1,
  },
];

export const CH2_2_4_NARRATE_CUES: readonly TimedCue[] = [
  {
    text: 'Minh giữ lời.',
    startSec: 0.1,
    endSec: 1.4,
  },
  {
    text: 'Trong những chuyến xe sau đó, mỗi khi có dịp gặp nhau, anh lại kể cho An nghe vài chuyện dọc đường.',
    startSec: 1.5,
    endSec: 8.0,
  },
  {
    text: 'Có hôm An dành cho anh một củ khoai luộc, có hôm Minh mang đến mấy mẩu chuyện vui nghe được từ đồng đội.',
    startSec: 8.1,
    endSec: 15.1,
  },
  {
    text: 'Những cuộc gặp tuy ngắn ngủi nhưng dần trở thành điều mà cả hai mong đợi.',
    startSec: 15.2,
    endSec: 18.8,
  },
];

export const CH2_2_5_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-5-comb-intro.m4a',
    clipStart: 0.8,
    clipEnd: 11.8,
    fallbackDuration: 11.0,
  },
  { fallbackDuration: 2.2 },
  {
    src: 'assets/audio/ch2-2-5-an-tease.m4a',
    clipStart: 0.7,
    clipEnd: 2.8,
    fallbackDuration: 2.1,
  },
  {
    src: 'assets/audio/ch2-2-5-comb-pocket.m4a',
    clipStart: 1.0,
    clipEnd: 11.2,
    fallbackDuration: 10.2,
  },
];

export const CH2_2_5_INTRO_CUES: readonly TimedCue[] = [
  {
    text: 'Một lần trở lại Truông Bồn, Minh dúi vào tay An một chiếc lược nhôm nhỏ làm từ mảnh xác máy bay.',
    startSec: 0.1,
    endSec: 6.6,
  },
  {
    text: 'Những chiếc răng lược được giũa bằng tay, có chỗ còn hơi lệch:',
    startSec: 6.7,
    endSec: 10.8,
  },
];

export const CH2_2_5_MINH_CUES: readonly TimedCue[] = [
  {
    text: '— Tặng o, coi như có cái mà\u00A0nhớ.',
    startSec: 0.1,
    endSec: 1.9,
  },
];

export const CH2_2_5_AN_CUES: readonly TimedCue[] = [
  {
    text: '— Ai mà thèm nhớ\u00A0anh!',
    startSec: 0.1,
    endSec: 1.9,
  },
];

export const CH2_2_5_OUTRO_CUES: readonly TimedCue[] = [
  {
    text: 'An cầm chiếc lược còn ấm hơi tay, má bỗng dưng nóng bừng dù gió rừng thổi lạnh.',
    startSec: 0.1,
    endSec: 5.5,
  },
  {
    text: 'Miệng nói vậy, nhưng o vẫn cẩn thận cất chiếc lược vào túi áo.',
    startSec: 6.0,
    endSec: 10.0,
  },
];

export const CH2_2_6_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-6-postbox-intro.m4a',
    clipStart: 0.8,
    clipEnd: 18.5,
    fallbackDuration: 17.7,
  },
  {
    src: 'assets/audio/ch2-2-6-an-postbox.m4a',
    clipStart: 0.5,
    clipEnd: 4.8,
    fallbackDuration: 4.3,
  },
  { fallbackDuration: 2.3 },
  {
    src: 'assets/audio/ch2-2-6-no-stamp.m4a',
    clipStart: 0.5,
    clipEnd: 3.7,
    fallbackDuration: 3.2,
  },
];

export const CH2_2_6_INTRO_CUES: readonly TimedCue[] = [
  {
    text: 'Nhưng những chuyến xe của Minh chẳng có ngày giờ cố định.',
    startSec: 0.1,
    endSec: 3.5,
  },
  {
    text: 'Có khi anh qua Truông Bồn mà An đang làm nhiệm vụ ở nơi khác.',
    startSec: 3.7,
    endSec: 8.5,
  },
  {
    text: 'Có khi An đợi mãi đến hết ca vẫn chẳng thấy bóng anh.',
    startSec: 8.7,
    endSec: 12.8,
  },
  {
    text: 'Một hôm, An chỉ cho Minh một hốc đá nhỏ nằm bên bụi mua ven đường:',
    startSec: 13.0,
    endSec: 17.5,
  },
];

export const CH2_2_6_AN_CUES: readonly TimedCue[] = [
  {
    text: '— Khi mô anh qua mà nỏ thấy em, có thư thì cứ để ở hốc đá ni\u00A0nghe!',
    startSec: 0.1,
    endSec: 4.1,
  },
];

export const CH2_2_6_MINH_CUES: readonly TimedCue[] = [
  {
    text: '— Rứa là bọn mình có bưu điện riêng rồi\u00A0hè?',
    startSec: 0.1,
    endSec: 2.0,
  },
];

export const CH2_2_6_NO_STAMP_CUES: readonly TimedCue[] = [
  {
    text: '— Bưu điện chi mà nỏ có tem, có dấu hết\u00A0rứa!',
    startSec: 0.1,
    endSec: 3.0,
  },
];

export const CH2_2_7_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch2-2-7-closing.m4a',
    clipStart: 0.8,
    clipEnd: 8.5,
    fallbackDuration: 7.7,
  },
];

export const CH2_2_7_CUES: readonly TimedCue[] = [
  {
    text: 'Thế là giữa những tháng ngày Truông Bồn ngập trong khói bom,',
    startSec: 0.1,
    endSec: 3.7,
  },
  {
    text: 'một “bưu điện” kỳ lạ của tuổi hai mươi đã ra đời như\u00A0thế.',
    startSec: 3.8,
    endSec: 7.5,
  },
];

/* ==================== Chương 3 ==================== */

export const CH3_3_1_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-1-1.m4a',
    clipStart: 0.5,
    clipEnd: 33.6,
    fallbackDuration: 33.1,
  },
];

export const CH3_3_1_1_CUES: readonly TimedCue[] = [
  {
    text: 'Suốt ba tháng trời, từ tháng Tám sang tháng Mười, cái hốc đá bên bụi mua trở thành nơi giữ nhịp đập cho hai trái tim trẻ.',
    startSec: 0.3,
    endSec: 8.2,
  },
  {
    text: 'Không phải chuyến xe nào Minh cũng có dịp để lại thư.',
    startSec: 8.6,
    endSec: 12.8,
  },
  {
    text: 'Có những lá thư chỉ mất vài ngày để đến tay người nhận, cũng có những mẩu giấy nằm chờ hàng tuần mới được mở.',
    startSec: 13.1,
    endSec: 19.3,
  },
  {
    text: 'An thường gấp thư thành bốn, gửi vào hốc đá rồi trở về đơn vị.',
    startSec: 19.8,
    endSec: 24.0,
  },
  {
    text: 'Minh cũng gửi lại những dòng chữ viết vội trong những lúc hiếm hoi được nghỉ.',
    startSec: 24.5,
    endSec: 29.0,
  },
  {
    text: 'Không tem, không địa chỉ.',
    startSec: 29.4,
    endSec: 30.8,
  },
  {
    text: 'Vậy mà những lá thư vẫn nối tiếp nhau.',
    startSec: 31.0,
    endSec: 32.8,
  },
];

export const CH3_3_2_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-2-1-and-3-2-3-lead.m4a',
    clipStart: 0.8,
    clipEnd: 27.7,
    fallbackDuration: 26.9,
  },
];

export const CH3_3_2_1_PARA1_CUES: readonly TimedCue[] = [
  {
    text: 'Những ngày ấy, cuộc sống của An không chỉ có những lá thư.',
    startSec: 0.2,
    endSec: 4.5,
  },
  {
    text: 'Có hôm cả tiểu đội trở về lán với bộ quần áo ướt sũng, mệt rã rời chẳng còn sức mà trêu đùa nhau.',
    startSec: 4.7,
    endSec: 11.2,
  },
];

export const CH3_3_2_1_PARA2_CUES: readonly TimedCue[] = [
  {
    text: 'Bữa ăn chỉ có nồi cháo loãng hoặc mấy củ khoai luộc.',
    startSec: 11.4,
    endSec: 15.2,
  },
  {
    text: 'Mọi người ngồi sát bên nhau, vừa ăn vừa kể chuyện nhà.',
    startSec: 15.4,
    endSec: 19.3,
  },
  {
    text: 'Những lúc được nghỉ, người tranh thủ vá lại chiếc áo rách, người giặt giũ, người cất giọng hát một câu ví quê mình.',
    startSec: 19.5,
    endSec: 26.7,
  },
];

export const CH3_3_2_2_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 2.8 }];

export const CH3_3_2_2_CUES: readonly TimedCue[] = [
  {
    text: 'Bên ánh đèn dầu ấm giữa đêm rừng, nồi khoai luộc và tiếng hát câu ví nối dài hơi ấm của tình đồng đội.',
    startSec: 0.2,
    endSec: 2.6,
  },
];

export const CH3_3_2_3_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-2-1-and-3-2-3-lead.m4a',
    clipStart: 27.9,
    clipEnd: 35.0,
    fallbackDuration: 7.1,
  },
  {
    fallbackDuration: 2.4,
  },
  {
    src: 'assets/audio/ch3-3-2-3-an-reply.m4a',
    clipStart: 0.4,
    clipEnd: 2.1,
    fallbackDuration: 1.7,
  },
  {
    src: 'assets/audio/ch3-3-2-3-outro.m4a',
    clipStart: 0.6,
    clipEnd: 11.8,
    fallbackDuration: 11.2,
  },
];

export const CH3_3_2_3_LEAD_CUES: readonly TimedCue[] = [
  {
    text: 'Một buổi được nghỉ, An lấy chiếc lược Minh tặng ra chải tóc.',
    startSec: 0.1,
    endSec: 3.7,
  },
  {
    text: 'Cô bạn cùng lán trông thấy, liền huých nhẹ vào vai:',
    startSec: 3.8,
    endSec: 6.9,
  },
];

export const CH3_3_2_3_LEFT_BUBBLE_CUES: readonly TimedCue[] = [
  {
    text: 'Dạo ni có người thương rồi hay răng mà chăm chải tóc\u00A0rứa?',
    startSec: 0.1,
    endSec: 2.2,
  },
];

export const CH3_3_2_3_RIGHT_BUBBLE_CUES: readonly TimedCue[] = [
  {
    text: 'Nỏ có ai hết!',
    startSec: 0.1,
    endSec: 1.4,
  },
];

export const CH3_3_2_3_OUTRO_CUES: readonly TimedCue[] = [
  {
    text: 'An vội cất chiếc lược, mặt đỏ bừng. Cả lán lại rộ lên tiếng cười.',
    startSec: 0.2,
    endSec: 5.0,
  },
  {
    text: 'Những tiếng cười ấy chẳng kéo dài được bao lâu, nhưng đủ để họ quên đi mệt nhọc trong chốc lát.',
    startSec: 5.2,
    endSec: 11.0,
  },
];

export const CH3_3_3_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 3.2 }];

export const CH3_3_3_CUES: readonly TimedCue[] = [
  {
    text: 'Giữa những năm tháng xa nhà, thư tay là nơi gửi gắm nỗi nhớ và lời động viên.',
    startSec: 0.2,
    endSec: 3.0,
  },
];

export const CH3_3_4_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-4-1.m4a',
    clipStart: 0.8,
    clipEnd: 31.8,
    fallbackDuration: 31.0,
  },
];

export const CH3_3_4_1_CUES: readonly TimedCue[] = [
  {
    text: 'Trong căn hầm trú ẩn chật hẹp, những lá thư được viết vội dưới ánh đèn pin yếu ớt.',
    startSec: 0.2,
    endSec: 5.8,
  },
  {
    text: 'Vách đất ẩm lạnh, An ngồi bó gối, đặt cuốn vở nhỏ lên đầu gối rồi nắn nót từng hàng chữ.',
    startSec: 6.0,
    endSec: 12.7,
  },
  {
    text: 'Giữa những ngày tháng đầy lo âu, những lá thư trở thành khoảng bình yên nhỏ bé của hai người.',
    startSec: 12.9,
    endSec: 19.0,
  },
  {
    text: 'Có lúc An kể mình mệt, có lúc Minh thú nhận anh nhớ nhà.',
    startSec: 19.2,
    endSec: 23.7,
  },
  {
    text: 'Nhưng sau những lời hỏi thăm bao giờ cũng là một câu động viên, một chuyện vui hay một lời hẹn gặp lại.',
    startSec: 23.9,
    endSec: 30.7,
  },
];

export const CH3_3_4_2_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-4-2.m4a',
    clipStart: 0.8,
    clipEnd: 24.8,
    fallbackDuration: 24.0,
  },
];

export const CH3_3_4_2_CUES: readonly TimedCue[] = [
  {
    text: 'An kể cho Minh nghe về nhành hoa mua tím vừa trổ bông ngay bên miệng hố bom sau trận mưa rừng đêm qua,',
    startSec: 0.2,
    endSec: 9.7,
  },
  {
    text: 'về bữa khoai luộc chia cùng đồng đội, về chiếc áo mới vá lại và cả những câu trêu chọc của mấy cô bạn cùng lán.',
    startSec: 9.8,
    endSec: 15.7,
  },
  {
    text: 'Minh lại kể những đêm vượt đèo, nhìn ánh trăng mà nhớ tiếng cười giòn tan của cô gái thanh niên xung phong đất Nghệ.',
    startSec: 15.9,
    endSec: 23.7,
  },
];

export const CH3_LETTER_AN_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-letter-an.m4a',
    clipStart: 0.8,
    clipEnd: 19.8,
    fallbackDuration: 19.0,
  },
];

export const CH3_LETTER_AN_CUES: readonly TimedCue[] = [
  {
    text: 'Anh Minh, dạo ni anh có khỏe không?',
    startSec: 0.2,
    endSec: 2.8,
  },
  {
    text: 'Hôm qua bọn em được ăn khoai luộc.',
    startSec: 3.0,
    endSec: 5.6,
  },
  {
    text: 'Em định để dành cho anh một củ, mà chờ mãi chẳng thấy anh qua.',
    startSec: 5.7,
    endSec: 10.4,
  },
  {
    text: 'Chiếc lược anh cho, em vẫn giữ.',
    startSec: 10.6,
    endSec: 12.9,
  },
  {
    text: 'Mấy chị cứ trêu em suốt.',
    startSec: 13.0,
    endSec: 14.7,
  },
  {
    text: 'Anh đi đường nhớ giữ gìn sức khỏe, có dịp thì viết thư cho em nghe.',
    startSec: 14.8,
    endSec: 18.6,
  },
];

export const CH3_LETTER_MINH_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 8.5 }];

export const CH3_LETTER_MINH_CUES: readonly TimedCue[] = [
  {
    text: 'An, anh vẫn khỏe.',
    startSec: 0.2,
    endSec: 1.5,
  },
  {
    text: 'Đọc thư em mà thấy thèm củ khoai quê mình quá.',
    startSec: 1.6,
    endSec: 4.0,
  },
  {
    text: 'Lâu rồi anh chưa được nghe em hát. Bữa mô gặp lại, em hát cho anh nghe một câu ví nhé.',
    startSec: 4.1,
    endSec: 6.4,
  },
  {
    text: 'Chiếc lược có răng mô bị gãy thì cứ giữ lấy, anh làm cái khác cho.',
    startSec: 6.5,
    endSec: 8.3,
  },
];

export const CH3_3_5_1_STEPS: readonly TimelineStep[] = [
  { fallbackDuration: 4.6 },
  {
    src: 'assets/audio/ch3-3-5-2-and-3-6-1a.m4a',
    clipStart: 11.8,
    clipEnd: 14.7,
    fallbackDuration: 2.9,
  },
];

export const CH3_3_5_1_LEAD_CUES: readonly TimedCue[] = [
  {
    text: '“Hòa bình lập lại, anh sẽ lái xe đưa em đi qua con đường này vào ban ngày, không cần tắt đèn pha, để em ngắm cho thỏa thích rừng thông quê mình.”',
    startSec: 0.2,
    endSec: 4.4,
  },
];

export const CH3_3_5_1_REPLY_CUES: readonly TimedCue[] = [
  {
    text: '“Anh nhớ giữ lời đó nghe.”',
    startSec: 0.2,
    endSec: 2.6,
  },
];

export const CH3_3_5_2_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-5-2-and-3-6-1a.m4a',
    clipStart: 0.4,
    clipEnd: 12.1,
    fallbackDuration: 11.7,
  },
];

export const CH3_3_5_2_CUES: readonly TimedCue[] = [
  {
    text: 'An đọc đi đọc lại những dòng chữ ấy.',
    startSec: 0.1,
    endSec: 3.4,
  },
  {
    text: 'O lấy một cánh hoa mua nhỏ, ép vào trang vở rồi gửi cho Minh cùng lá thư hồi đáp.',
    startSec: 3.4,
    endSec: 9.1,
  },
  {
    text: 'Trong thư chỉ có thêm một dòng ngắn ngủi',
    startSec: 9.1,
    endSec: 11.6,
  },
];

export const CH3_3_6_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-5-2-and-3-6-1a.m4a',
    clipStart: 14.9,
    clipEnd: 38.4,
    fallbackDuration: 23.5,
  },
  {
    src: 'assets/audio/ch3-3-6-1b-and-3-6-2.m4a',
    clipStart: 0.7,
    clipEnd: 21.4,
    fallbackDuration: 20.7,
  },
];

export const CH3_3_6_1_PARA1_CUES: readonly TimedCue[] = [
  {
    text: 'Nhưng rồi bom đạn ngày càng ác liệt.',
    startSec: 0.1,
    endSec: 2.6,
  },
  {
    text: 'Những trận mưa kéo dài khiến mặt đường lầy lội, công việc của An và đồng đội cũng nặng nhọc hơn trước.',
    startSec: 2.6,
    endSec: 9.3,
  },
  {
    text: 'Có những ngày, hốc đá vẫn trống không.',
    startSec: 9.3,
    endSec: 12.1,
  },
  {
    text: 'Mỗi khi có dịp đi ngang qua bụi mua, An lại dừng chân nhìn vào bên trong rồi thất vọng quay về.',
    startSec: 12.1,
    endSec: 17.6,
  },
  {
    text: 'O không biết Minh đang ở đâu, cũng chẳng có cách nào hỏi thăm tin tức của anh.',
    startSec: 17.6,
    endSec: 23.3,
  },
];

export const CH3_3_6_1_PARA2_CUES: readonly TimedCue[] = [
  {
    text: 'Nỗi lo thắt ruột gan,',
    startSec: 0.1,
    endSec: 2.1,
  },
  {
    text: 'nhưng đêm về trong hầm, An vẫn cắn bút viết những lời thật vui vẻ để nếu anh có ghé qua thì không phải bận lòng.',
    startSec: 2.1,
    endSec: 8.8,
  },
  {
    text: 'O viết rồi lại gạch đi, muốn hỏi anh có gặp chuyện gì không, muốn trách sao lâu rồi chẳng có tin.',
    startSec: 8.8,
    endSec: 17.1,
  },
  {
    text: 'Nhưng cuối cùng, lá thư chỉ còn những lời giản dị:',
    startSec: 17.1,
    endSec: 20.5,
  },
];

export const CH3_3_6_2_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch3-3-6-1b-and-3-6-2.m4a',
    clipStart: 21.4,
    clipEnd: 27.8,
    fallbackDuration: 6.4,
  },
];

export const CH3_3_6_2_CUES: readonly TimedCue[] = [
  {
    text: '“Em vẫn khỏe.',
    startSec: 0.1,
    endSec: 1.4,
  },
  {
    text: 'Anh cứ yên tâm làm nhiệm vụ.',
    startSec: 1.4,
    endSec: 3.4,
  },
  {
    text: 'Khi mô có dịp thì về, em\u00A0vẫn\u00A0đợi.”',
    startSec: 3.4,
    endSec: 6.1,
  },
];

/* ==================== Chương 4 ==================== */

export const CH4_4_0_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-4-0.m4a',
    clipStart: 0.6,
    clipEnd: 30.6,
    fallbackDuration: 30.0,
  },
];

export const CH4_4_0_CUES: readonly TimedCue[] = [
  {
    text: 'Ngày 30 tháng 10 năm 1968.',
    startSec: 0.2,
    endSec: 4.2,
  },
  {
    text: 'Ở Truông Bồn, những câu chuyện về ngày trở về bỗng được nhắc đến nhiều hơn.',
    startSec: 4.2,
    endSec: 9.6,
  },
  {
    text: 'Một số đội viên đã hết thời hạn phục vụ, chuẩn bị rời đơn vị để trở về quê hương.',
    startSec: 9.6,
    endSec: 15.4,
  },
  {
    text: 'Trong lán nghỉ, mọi người ríu rít kể cho nhau nghe những dự định còn dang dở.',
    startSec: 15.4,
    endSec: 21.6,
  },
  {
    text: 'Người muốn về giúp cha mẹ làm ruộng, người mong được tiếp tục đi học,',
    startSec: 21.6,
    endSec: 26.6,
  },
  {
    text: 'có người đã tính đến chuyện dựng vợ, gả chồng.',
    startSec: 26.6,
    endSec: 29.9,
  },
];

export const CH4_MEAL_BEAT1_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 2.0 }];
export const CH4_MEAL_BEAT2_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-4-1-beat2.m4a',
    clipStart: 0.4,
    clipEnd: 3.9,
    fallbackDuration: 3.5,
  },
];
export const CH4_MEAL_BEAT3_STEPS: readonly TimelineStep[] = [
  { fallbackDuration: 1.9 },
  {
    src: 'assets/audio/ch4-4-1-beat3.m4a',
    clipStart: 0.4,
    clipEnd: 2.8,
    fallbackDuration: 2.4,
  },
];

export const CH4_MEAL_LEFT_1_2_CUES: readonly TimedCue[] = [
  {
    text: 'Sau ni về nhà mi định mần chi',
    startSec: 0.1,
    endSec: 1.9,
  },
];
export const CH4_MEAL_LEFT_3_CUES: readonly TimedCue[] = [
  {
    text: 'Rứa cí anh lái xe nớ của mi thì răng',
    startSec: 0.1,
    endSec: 1.8,
  },
];
export const CH4_MEAL_RIGHT_2_CUES: readonly TimedCue[] = [
  {
    text: 'Cò lẹ em đi học lại',
    startSec: 0.1,
    endSec: 3.3,
  },
];
export const CH4_MEAL_RIGHT_3_CUES: readonly TimedCue[] = [
  {
    text: 'Thì để anh nớ chở e đi học',
    startSec: 0.1,
    endSec: 2.2,
  },
];

export const CH4_4_2_1_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-4-2-1.m4a',
    clipStart: 8.4,
    clipEnd: 32.5,
    fallbackDuration: 24.1,
  },
];

export const CH4_4_2_1_CUES: readonly TimedCue[] = [
  {
    text: 'Trong căn hầm trú ẩn nồng mùi đất ẩm,',
    startSec: 0.1,
    endSec: 3.6,
  },
  {
    text: 'An ngồi bó gối, bật chiếc đèn pin nhỏ xíu, nắn nót viết thêm một lá thư cho Minh.',
    startSec: 3.6,
    endSec: 8.6,
  },
  {
    text: 'An kể về những câu chuyện trong bữa ăn, về những người đồng đội sắp trở về quê và cả mong muốn được đi học của mình.',
    startSec: 8.6,
    endSec: 16.1,
  },
  {
    text: 'O còn kể rằng chiếc lược nhôm Minh tặng vẫn được giữ cẩn thận,',
    startSec: 16.1,
    endSec: 20.6,
  },
  {
    text: 'chỉ có một chiếc răng đã bị cong đi đôi chút.',
    startSec: 20.6,
    endSec: 23.8,
  },
];

export const CH4_4_2_1_LETTER_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-4-2-1-letter.m4a',
    clipStart: 0.8,
    clipEnd: 16.3,
    fallbackDuration: 15.5,
  },
];

export const CH4_4_2_1_LETTER_CUES: readonly TimedCue[] = [
  {
    text: 'Anh còn nhớ lời hẹn đưa em qua Truông Bồn vào ban ngày không?',
    startSec: 0.2,
    endSec: 4.2,
  },
  {
    text: 'Em vẫn giữ chiếc lược anh cho,',
    startSec: 4.2,
    endSec: 6.2,
  },
  {
    text: 'khi mô gặp, anh sửa giúp em một chiếc răng bị cong nghe.',
    startSec: 6.2,
    endSec: 10.2,
  },
  {
    text: 'Còn nhiều chuyện em muốn kể lắm,',
    startSec: 10.2,
    endSec: 12.2,
  },
  {
    text: 'thôi để dành đến lần gặp sau.',
    startSec: 12.2,
    endSec: 14.2,
  },
  {
    text: 'Em đợi anh.',
    startSec: 14.2,
    endSec: 15.2,
  },
];

export const CH4_4_2_2_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 4.0 }];
export const CH4_4_2_2_CUES: readonly TimedCue[] = [
  {
    text: 'Viết xong, An gấp tờ giấy làm tư. An gửi lá thư vào hốc đá quen thuộc rồi trở về cùng đồng đội.',
    startSec: 0.3,
    endSec: 3.7,
  },
];

export const CH4_S08_5_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 3.2 }];
export const CH4_S08_5_CUES: readonly TimedCue[] = [
  {
    text: 'Mặt đất rung chuyển, khói bụi mịt mù nuốt chửng tất cả... Chiếc hốc đá và bức thư dần mờ đi trong màn bụi.',
    startSec: 0.3,
    endSec: 3.0,
  },
];

export const CH4_S10_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-s10-s11.m4a',
    clipStart: 0.8,
    clipEnd: 37.5,
    fallbackDuration: 36.7,
  },
];

export const CH4_S10_CUES: readonly TimedCue[] = [
  {
    text: 'Chiều 31/10/1968. Trời đã quang mây, nắng chiều hắt xuống cung đường Truông Bồn tan hoang cày xới.',
    startSec: 0.2,
    endSec: 12.0,
  },
  {
    text: 'Minh dừng xe bên gốc cây mua già, run rẩy lấy từ hốc đá tờ giấy gấp tư còn vương bụi đất đỏ — dòng chữ cuối vẫn vẹn nguyên:',
    startSec: 12.2,
    endSec: 31.2,
  },
  {
    text: '“Em đợi anh.”',
    startSec: 31.2,
    endSec: 36.2,
  },
];

export const CH4_S11_STEPS: readonly TimelineStep[] = [
  {
    src: 'assets/audio/ch4-s10-s11.m4a',
    clipStart: 37.8,
    clipEnd: 64.5,
    fallbackDuration: 26.7,
  },
];

export const CH4_S11_LINE1_CUES: readonly TimedCue[] = [
  {
    text: 'Minh ngẩng lên tìm bóng áo xanh quen thuộc, nhưng không còn ai nữa.',
    startSec: 0.2,
    endSec: 4.8,
  },
];

export const CH4_S11_LINE2_CUES: readonly TimedCue[] = [
  {
    text: 'O An và đồng đội đã mãi mãi nằm lại trong lòng đất mẹ Truông Bồn ở tuổi hai mươi.',
    startSec: 15.2,
    endSec: 21.0,
  },
  {
    text: 'Dưới lớp đất đỏ cày xới, chiếc lược nhôm đẽo từ mảnh xác máy bay vẫn nằm yên lặng lẽ...',
    startSec: 21.0,
    endSec: 26.4,
  },
];

export const CH4_MEMORIAL_STEPS: readonly TimelineStep[] = [{ fallbackDuration: 4.5 }];
export const CH4_MEMORIAL_LEAD_CUES: readonly TimedCue[] = [
  {
    text: 'Ngày 31 tháng 10 năm 1968, 13 thanh niên xung phong thuộc Tiểu đội 2, Đại đội 317 đã hy sinh tại Truông Bồn. Tiểu đội trưởng Trần Thị Thông là người sống sót duy nhất của tiểu đội. Nhiều dự định trở về quê hương và những ước mơ tuổi trẻ đã mãi mãi dang dở.',
    startSec: 0.2,
    endSec: 4.3,
  },
];
