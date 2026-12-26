(() => {
  'use strict';

  const t = String.raw;
  const pair = (en, id) => [en, id];
  const prompt = (marks, en, id) => ({ marks, text: pair(en, id) });

  const questions = { 10: [], 11: [] };
  function add(chapter, id, title, setup, parts, hints, optional = false) {
    questions[chapter].push({ id, title, setup, parts, hints, optional });
  }

  add(10, '10a', pair('A tangent at π/6', 'Garis singgung di π/6'),
    pair(t`The curve is ⟦y=\ln(2+\cos 3x)⟧, with x in radians.`,
         t`Persamaan kurvanya ⟦y=\ln(2+\cos 3x)⟧, dengan x dalam radian.`),
    [
      prompt(3, t`Find ⟦dy/dx⟧.`, t`Tentukan ⟦dy/dx⟧.`),
      prompt(3, t`Find the exact equation of the tangent at ⟦x=\pi/6⟧.`, t`Tentukan persamaan eksak garis singgung di ⟦x=\pi/6⟧.`)
    ],
    [pair('Which function acts first on 3x, and which acts last?', 'Operasi apa yang pertama kali bekerja pada 3x, dan operasi apa yang terakhir?'),
     pair('Find the height from the original curve and the gradient from its derivative.', 'Cari tinggi titik dari persamaan kurva, lalu cari gradien dari turunannya.')]);

  add(10, '10b', pair('Does the curve turn?', 'Apakah kurvanya berbalik arah?'),
    pair(t`Let ⟦f(x)=(x^2+1)e^{-x}⟧.`, t`Diberikan ⟦f(x)=(x^2+1)e^{-x}⟧.`),
    [
      prompt(3, t`Differentiate f and write ⟦f'(x)⟧ as a product with a squared factor.`,
                t`Turunkan f dan tulis ⟦f'(x)⟧ dalam bentuk hasil kali yang memuat faktor kuadrat.`),
      prompt(3,'Find the stationary point. Decide whether it is a local maximum, a local minimum, or neither. Justify your answer.',
               'Tentukan titik stasioner. Jelaskan apakah titik itu maksimum lokal, minimum lokal, atau bukan keduanya.')
    ],
    [pair('After differentiating, look for the exponential common to both terms.', 'Setelah menurunkan, cari faktor eksponen yang muncul pada kedua suku.'),
     pair('A square is positive on both sides of its zero. What happens to the sign of the derivative?', 'Bentuk kuadrat bernilai positif di kedua sisi akarnya. Bagaimana tanda turunannya?')]);

  add(10, '10c', pair('Two routes to the same gradient', 'Dua cara mencari gradien yang sama'),
    pair(t`Let ⟦g(x)=\ln\!\bigl((x+2)/(x+1)\bigr)⟧ for ⟦x>-1⟧.`, t`Diberikan ⟦g(x)=\ln\!\bigl((x+2)/(x+1)\bigr)⟧ untuk ⟦x>-1⟧.`),
    [
      prompt(3,'Differentiate g by first writing it as a difference of logarithms.','Turunkan g dengan terlebih dahulu menulisnya sebagai selisih logaritma.'),
      prompt(3,'Obtain the same derivative using the quotient rule and chain rule on the original expression.','Dapatkan turunan yang sama dengan aturan hasil bagi dan rantai pada bentuk semula.'),
      prompt(2,'Find the equation of the normal at x = 0.','Tentukan persamaan garis normal di x = 0.')
    ],
    [pair('On the given domain, both x + 2 and x + 1 are positive.', 'Pada domain yang diberikan, x + 2 dan x + 1 sama-sama positif.'),
     pair('For the second route, set the whole quotient equal to u and then differentiate ln u.', 'Pada cara kedua, namai seluruh pecahan sebagai u, lalu turunkan ln u.')]);

  add(10, '10d', pair('A maximum on a closed interval', 'Maksimum pada interval tertutup'),
    pair(t`Suppose ⟦f(x)=e^{2x}\cos x⟧ for ⟦0\le x\le\pi/2⟧.`, t`Diberikan ⟦f(x)=e^{2x}\cos x⟧ untuk ⟦0\le x\le\pi/2⟧.`),
    [
      prompt(3,'Differentiate f and find the exact x-coordinate of the stationary point in the interval.', 'Turunkan f dan cari koordinat x eksak titik stasioner pada interval tersebut.'),
      prompt(3,'Show that this is the absolute maximum and find its exact value.', 'Tunjukkan bahwa titik itu memberi maksimum mutlak, lalu cari nilai eksaknya.')
    ],
    [pair(t`Inside the interval, factor out the positive ⟦e^{2x}⟧ and divide the stationary equation by ⟦\cos x⟧.`, t`Di bagian dalam interval, keluarkan faktor positif ⟦e^{2x}⟧. Bagi persamaan stasionernya dengan ⟦\cos x⟧.`),
     pair('If tan x = 2, draw a right triangle with legs 1 and 2.', 'Jika tan x = 2, buat segitiga siku-siku dengan sisi siku-siku 1 dan 2.')]);

  add(10, '10e', pair('A parameter from a stationary point', 'Parameter dari titik stasioner'),
    pair(t`The function ⟦f(x)=\ln x+a/x⟧ for ⟦x>0⟧ has a stationary point when ⟦x=3⟧. Here a is a constant.`,
         t`Fungsi ⟦f(x)=\ln x+a/x⟧ untuk ⟦x>0⟧ memiliki titik stasioner saat ⟦x=3⟧. Huruf a adalah konstanta.`),
    [
      prompt(3,'Find a.','Tentukan a.'),
      prompt(3,'Find the exact coordinates and classify the stationary point.','Tentukan koordinat eksak dan jenis titik stasionernya.')
    ],
    [pair('The given information is about the slope at 3. Which expression must equal zero there?', 'Informasi yang diberikan berkaitan dengan gradien saat x = 3. Ekspresi mana yang harus bernilai nol?'),
     pair('After finding a, write the derivative as a single fraction and inspect its numerator.', 'Setelah mendapat a, tulis turunannya sebagai satu pecahan, lalu periksa pembilangnya.')]);

  add(10, '10f', pair('A familiar limit in disguise', 'Mengenali turunan dari bentuk limit'),
    pair('', ''),
    [prompt(4, t`Evaluate ⟦\displaystyle\lim_{h\to0}\frac{\ln(1+2h)-\ln(1+h)}{h}⟧ by identifying it as a derivative at 0.`,
               t`Hitung ⟦\displaystyle\lim_{h\to0}\frac{\ln(1+2h)-\ln(1+h)}{h}⟧ dengan mengenalinya sebagai turunan di 0.`)],
    [pair('What function of h could supply the entire numerator?', 'Fungsi apa yang bisa mewakili seluruh pembilang?'),
     pair(t`Look for the form ⟦[G(h)-G(0)]/h⟧.`, t`Cari bentuk ⟦[G(h)-G(0)]/h⟧.`)], true);

  add(11, '11a', pair('Same numerator, different outcomes', 'Pembilang sama, hasil berbeda'),
    pair('For both integrals, take x > 0.', 'Untuk kedua integral, gunakan x > 0.'),
    [
      prompt(2, t`Find ⟦\displaystyle\int 6x^2(2x^3+1)^4\,dx⟧.`, t`Tentukan ⟦\displaystyle\int 6x^2(2x^3+1)^4\,dx⟧.`),
      prompt(3, t`Find ⟦\displaystyle\int \frac{6x^2}{2x^3+1}\,dx⟧. Explain why the same power formula cannot be used here.`,
                t`Tentukan ⟦\displaystyle\int \frac{6x^2}{2x^3+1}\,dx⟧. Jelaskan mengapa aturan pangkat yang sama tidak bisa dipakai di sini.`)
    ],
    [pair('Look at the derivative of the expression shared by the two integrands.', 'Periksa turunan dari bentuk yang muncul pada kedua integran.'),
     pair('Compare the new exponents 4 and −1 after replacing the shared expression by u.', 'Bandingkan pangkat 4 dan −1 setelah mengganti bentuk yang sama dengan u.')]);

  add(11, '11b', pair('One factor left over', 'Ada satu faktor yang tersisa'),
    pair('', ''),
    [prompt(5, t`Evaluate exactly ⟦\displaystyle\int_0^1 x^3\sqrt{1+x^2}\,dx⟧. Show how you obtain your new limits if you change variables.`,
               t`Hitung nilai eksak ⟦\displaystyle\int_0^1 x^3\sqrt{1+x^2}\,dx⟧. Jika mengganti variabel, tunjukkan cara memperoleh batas barunya.`)],
    [pair('Split x³ into x² times x. Which piece can join dx?', 'Pisahkan x³ menjadi x² kali x. Bagian mana yang bisa digabungkan dengan dx?'),
     pair(t`With ⟦u=1+x^2⟧, rewrite the leftover x² as ⟦u-1⟧.`, t`Jika ⟦u=1+x^2⟧, ganti sisa x² dengan ⟦u-1⟧.`)]);

  add(11, '11c', pair('Two trigonometric shapes', 'Dua bentuk trigonometri'),
    pair('Angles are in radians.', 'Sudut dinyatakan dalam radian.'),
    [
      prompt(3,t`Evaluate exactly ⟦\displaystyle\int_0^{\pi/4}\sin^2(2x)\,dx⟧.`,t`Hitung nilai eksak ⟦\displaystyle\int_0^{\pi/4}\sin^2(2x)\,dx⟧.`),
      prompt(3,t`Evaluate exactly ⟦\displaystyle\int_0^{\pi/4}\sin(2x)\cos(2x)\,dx⟧. Give one reason your strategy fits this integrand.`,
               t`Hitung nilai eksak ⟦\displaystyle\int_0^{\pi/4}\sin(2x)\cos(2x)\,dx⟧. Beri satu alasan strategi yang kamu pilih cocok untuk integran ini.`)
    ],
    [pair('For the square, relate sine squared to the cosine of a doubled angle.', 'Untuk suku kuadrat, hubungkan sinus kuadrat dengan kosinus sudut ganda.'),
     pair('For the product, one factor is proportional to the derivative of the other.', 'Untuk hasil kali, satu faktor sebanding dengan turunan faktor yang lain.')]);

  add(11, '11d', pair('An integrand with a hidden second factor', 'Integran dengan faktor kedua yang tersembunyi'),
    pair('', ''),
    [
      prompt(3, t`Evaluate ⟦\displaystyle\int_1^e \ln x\,dx⟧ exactly.`, t`Hitung nilai eksak ⟦\displaystyle\int_1^e \ln x\,dx⟧.`),
      prompt(3, t`Evaluate ⟦\displaystyle\int_1^e x\ln x\,dx⟧ exactly. Explain which factor you differentiate.`,
                t`Hitung nilai eksak ⟦\displaystyle\int_1^e x\ln x\,dx⟧. Jelaskan faktor mana yang kamu turunkan.`)
    ],
    [pair('In part (a), think of ln x as 1 times ln x.', 'Pada bagian (a), anggap ln x sebagai 1 dikali ln x.'),
     pair('In both parts, differentiating ln x gives 1/x. What happens when it is multiplied by v?', 'Pada kedua bagian, turunan ln x adalah 1/x. Apa yang terjadi saat dikalikan dengan v?')]);

  add(11, '11e', pair('A rational function with matching degrees', 'Fungsi rasional dengan derajat yang sama'),
    pair(t`Let ⟦R(x)=\dfrac{x^2+2x+3}{(x+1)(x+2)}⟧.`, t`Diberikan ⟦R(x)=\dfrac{x^2+2x+3}{(x+1)(x+2)}⟧.`),
    [
      prompt(3, t`Write R in the form ⟦k+A/(x+1)+B/(x+2)⟧.`, t`Tulis R dalam bentuk ⟦k+A/(x+1)+B/(x+2)⟧.`),
      prompt(3, t`Hence find ⟦\displaystyle\int_0^1R(x)\,dx⟧ exactly. Express the logarithmic part as a single logarithm.`,
                t`Gunakan hasil tadi untuk menghitung ⟦\displaystyle\int_0^1R(x)\,dx⟧ secara eksak. Tulis bagian logaritmanya sebagai satu logaritma.`)
    ],
    [pair('Compare the leading terms of the numerator and denominator. How much of the denominator can you subtract from the numerator?', 'Bandingkan suku berpangkat tertinggi pada pembilang dan penyebut. Berapa kali penyebut bisa dikurangkan dari pembilang?'),
     pair('After removing the constant term, clear the denominators and choose x-values that make one factor vanish.', 'Setelah memisahkan suku konstan, hilangkan penyebut lalu pilih nilai x yang meniadakan satu faktor.')]);

  add(11, '11f', pair('Similar products, different strategies', 'Hasil kali mirip, strategi berbeda'),
    pair('For each integral, write one sentence explaining your method before you calculate.', 'Untuk tiap integral, tulis satu kalimat alasan pemilihan metode sebelum menghitung.'),
    [
      prompt(3,t`Evaluate exactly ⟦\displaystyle\int_0^1(x+1)e^{x^2+2x}\,dx⟧.`,t`Hitung nilai eksak ⟦\displaystyle\int_0^1(x+1)e^{x^2+2x}\,dx⟧.`),
      prompt(3,t`Evaluate exactly ⟦\displaystyle\int_0^1(x+1)e^{-x}\,dx⟧.`,t`Hitung nilai eksak ⟦\displaystyle\int_0^1(x+1)e^{-x}\,dx⟧.`)
    ],
    [pair('Compare the derivative of the exponent with the factor x + 1 in each integral.', 'Bandingkan turunan eksponen dengan faktor x + 1 pada masing-masing integral.'),
     pair('When the exponent is linear, differentiating x + 1 can simplify the remaining integral.', 'Saat eksponennya linear, menurunkan x + 1 bisa menyederhanakan integral yang tersisa.')]);

  add(11, '11g', pair('A journey with a change of direction', 'Gerak dengan perubahan arah'),
    pair(t`A particle travels on a line with velocity ⟦v(t)=e^t(2-e^t)⟧ m/s for ⟦0\le t\le\ln3⟧, with t measured in seconds.`,
         t`Sebuah partikel bergerak pada garis lurus dengan kecepatan ⟦v(t)=e^t(2-e^t)⟧ m/s untuk ⟦0\le t\le\ln3⟧, dengan t dalam detik.`),
    [
      prompt(2,'Find when the particle reverses direction.','Tentukan kapan partikel berbalik arah.'),
      prompt(4,'Find the displacement and the total distance travelled over the interval.','Tentukan perpindahan dan jarak total yang ditempuh selama interval tersebut.')
    ],
    [pair('The factor e to the t is always positive. When does the second factor change sign?', 'Faktor e pangkat t selalu positif. Kapan tanda faktor kedua berubah?'),
     pair('Use one antiderivative at the start, the reversal time, and the end. Compare signed displacement with distance.', 'Gunakan satu antiturunan pada waktu awal, waktu berbalik, dan waktu akhir. Bandingkan perpindahan bertanda dengan jarak.')]);

  add(11, '11h', pair('Two methods in one integral', 'Dua metode dalam satu integral'),
    pair('', ''),
    [prompt(5, t`Evaluate ⟦\displaystyle\int_0^1 x^3e^{x^2}\,dx⟧ exactly. Explain what your first step simplifies and why a second step is still needed.`,
               t`Hitung nilai eksak ⟦\displaystyle\int_0^1 x^3e^{x^2}\,dx⟧. Jelaskan apa yang disederhanakan oleh langkah pertama dan mengapa masih perlu langkah kedua.`)],
    [pair('Split x³ into x² times x. Try absorbing x dx together with the exponent.', 'Pisahkan x³ menjadi x² kali x. Coba serap x dx bersama dengan fungsi di dalam eksponen.'),
     pair('The new integrand is still a product. Which factor becomes simpler after differentiation?', 'Integran baru masih berbentuk hasil kali. Faktor mana yang menyederhana setelah diturunkan?')], true);

  window.ExamQuestions = questions;
})();
