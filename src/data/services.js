/**
 * Catalogue et tarifs, en dinars algériens hors taxes.
 *
 * per     : 'month' (mensuel, multiplié par la durée) ou 'once' (ponctuel)
 * type    : 'toggle' (oui/non), 'qty' (compteur) ou 'range' (curseur)
 * needs   : l'option n'est proposée qu'avec l'une de ces formules
 * from    : prix de départ, à confirmer après cahier des charges
 */
export const SERVICES = [
  {
    id: 'ads',
    name: { fr: 'Media buying', ar: 'الميديا باينغ' },
    desc: {
      fr: 'Vos campagnes Meta, TikTok et Google, créées, suivies et ajustées chaque semaine.',
      ar: 'حملاتك على Meta وTikTok وGoogle: إنشاء ومتابعة وتحسين كل أسبوع.',
    },
    formulas: [
      {
        id: 'start', price: 35000, per: 'month',
        name: { fr: 'Meta Ads', ar: 'Meta Ads' },
        points: {
          fr: ['Facebook et Instagram', "Jusqu'à 3 campagnes actives", 'Rapport mensuel'],
          ar: ['فيسبوك وإنستغرام', 'حتى 3 حملات نشطة', 'تقرير شهري'],
        },
      },
      {
        id: 'growth', price: 60000, per: 'month',
        name: { fr: 'Meta + TikTok', ar: 'Meta + TikTok' },
        points: {
          fr: ['Deux plateformes', "Jusqu'à 8 campagnes actives", 'Tests créatifs', 'Rapport toutes les 2 semaines'],
          ar: ['منصتان', 'حتى 8 حملات نشطة', 'اختبار الإعلانات', 'تقرير كل أسبوعين'],
        },
      },
      {
        id: 'scale', price: 95000, per: 'month',
        name: { fr: 'Multi-plateformes', ar: 'كل المنصات' },
        points: {
          fr: ['Meta, TikTok et Google', 'Campagnes sans limite', 'Reciblage et audiences similaires', 'Rapport hebdomadaire'],
          ar: ['Meta وTikTok وGoogle', 'حملات بلا حد', 'إعادة استهداف وجماهير مشابهة', 'تقرير أسبوعي'],
        },
      },
    ],
    options: [
      { id: 'audit', type: 'toggle', price: 15000, per: 'once', name: { fr: 'Audit du compte publicitaire', ar: 'تدقيق الحساب الإعلاني' } },
      { id: 'pixel', type: 'toggle', price: 20000, per: 'once', name: { fr: 'Pixel et suivi des conversions', ar: 'تركيب البيكسل وتتبّع التحويلات' } },
      { id: 'design', type: 'qty', max: 30, price: 2500, per: 'once', name: { fr: 'Visuel publicitaire', ar: 'تصميم إعلاني' } },
    ],
    budget: { min: 0, max: 1000000, step: 10000 },
  },
  {
    id: 'media',
    name: { fr: 'Audiovisuel et contenu', ar: 'السمعي البصري وصناعة المحتوى' },
    desc: {
      fr: 'Tournage, montage et création de contenu, à l’abonnement ou au projet.',
      ar: 'تصوير ومونتاج وصناعة محتوى، باشتراك شهري أو حسب المشروع.',
    },
    formulas: [
      {
        id: 'six', price: 45000, per: 'month',
        name: { fr: '6 vidéos par mois', ar: '6 فيديوهات شهريًا' },
        points: {
          fr: ['6 Reels ou TikTok', '6 visuels', '1 séance de tournage'],
          ar: ['6 فيديوهات Reels أو TikTok', '6 تصاميم', 'حصة تصوير واحدة'],
        },
      },
      {
        id: 'twelve', price: 80000, per: 'month',
        name: { fr: '12 vidéos par mois', ar: '12 فيديو شهريًا' },
        points: {
          fr: ['12 Reels ou TikTok', '10 visuels', '2 séances de tournage', 'Scripts et calendrier éditorial'],
          ar: ['12 فيديو Reels أو TikTok', '10 تصاميم', 'حصتا تصوير', 'سيناريوهات ورزنامة نشر'],
        },
      },
      {
        id: 'twenty', price: 130000, per: 'month',
        name: { fr: '20 vidéos par mois', ar: '20 فيديو شهريًا' },
        points: {
          fr: ['20 Reels ou TikTok', '15 visuels', '4 séances de tournage', 'Scripts, calendrier et publication'],
          ar: ['20 فيديو Reels أو TikTok', '15 تصميمًا', '4 حصص تصوير', 'سيناريوهات ورزنامة ونشر'],
        },
      },
    ],
    options: [
      { id: 'reel', type: 'qty', max: 30, price: 9000, per: 'once', name: { fr: 'Reel à l’unité', ar: 'فيديو Reel بالوحدة' } },
      { id: 'ugc', type: 'qty', max: 20, price: 12000, per: 'once', name: { fr: 'Vidéo UGC avec créateur', ar: 'فيديو UGC مع صانع محتوى' } },
      { id: 'photo', type: 'qty', max: 10, price: 30000, per: 'once', name: { fr: 'Shooting photo, demi-journée', ar: 'جلسة تصوير فوتوغرافي، نصف يوم' } },
      { id: 'spot', type: 'qty', max: 5, price: 80000, per: 'once', name: { fr: 'Spot publicitaire, 30 à 60 s', ar: 'ومضة إشهارية، من 30 إلى 60 ثانية' } },
      { id: 'corporate', type: 'qty', max: 3, price: 150000, per: 'once', name: { fr: 'Film institutionnel, 2 à 3 min', ar: 'فيلم مؤسساتي، من 2 إلى 3 دقائق' } },
      { id: 'drone', type: 'toggle', price: 25000, per: 'once', name: { fr: 'Prises de vue par drone', ar: 'تصوير بالدرون' }, hint: { fr: 'Sous réserve d’autorisation', ar: 'بشرط الحصول على الترخيص' } },
      { id: 'voice', type: 'qty', max: 20, price: 8000, per: 'once', name: { fr: 'Voix off, darija ou français', ar: 'تعليق صوتي، بالدارجة أو الفرنسية' } },
    ],
  },
  {
    id: 'closing',
    name: { fr: 'Closing et vente', ar: 'إغلاق الصفقات والبيع' },
    desc: {
      fr: 'Des closers qui appellent vos prospects, confirment vos commandes et concluent.',
      ar: 'فريق يتصل بعملائك المحتملين، يؤكد الطلبات ويُغلق الصفقات.',
    },
    formulas: [
      {
        id: 'half', price: 60000, per: 'month',
        name: { fr: 'Closer à mi-temps', ar: 'مُغلِق صفقات بنصف دوام' },
        points: {
          fr: ['4 h par jour, 5 jours sur 7', 'Appels et WhatsApp', 'Fixe + commission à convenir'],
          ar: ['4 ساعات يوميًا، 5 أيام في الأسبوع', 'مكالمات وواتساب', 'مبلغ ثابت + عمولة يُتفق عليها'],
        },
      },
      {
        id: 'full', price: 100000, per: 'month',
        name: { fr: 'Closer à plein temps', ar: 'مُغلِق صفقات بدوام كامل' },
        points: {
          fr: ['8 h par jour, 5 jours sur 7', 'Appels, WhatsApp et relances', 'Suivi dans votre CRM', 'Fixe + commission à convenir'],
          ar: ['8 ساعات يوميًا، 5 أيام في الأسبوع', 'مكالمات وواتساب ومتابعة', 'تسجيل في الـCRM', 'مبلغ ثابت + عمولة يُتفق عليها'],
        },
      },
      {
        id: 'team', price: 190000, per: 'month',
        name: { fr: 'Équipe de vente', ar: 'فريق مبيعات' },
        points: {
          fr: ['2 closers et 1 superviseur', 'Écoute et contrôle des appels', 'Rapport hebdomadaire', 'Fixe + commission à convenir'],
          ar: ['مُغلِقان ومشرف', 'الاستماع للمكالمات ومراقبتها', 'تقرير أسبوعي', 'مبلغ ثابت + عمولة يُتفق عليها'],
        },
      },
    ],
    options: [
      { id: 'confirm', type: 'range', max: 2000, step: 50, price: 150, per: 'month', name: { fr: 'Confirmation de commandes', ar: 'تأكيد الطلبات' }, unit: { fr: 'commandes par mois', ar: 'طلب شهريًا' } },
      { id: 'meeting', type: 'range', max: 60, step: 5, price: 3000, per: 'month', name: { fr: 'Rendez-vous B2B qualifiés', ar: 'مواعيد B2B مؤهلة' }, unit: { fr: 'rendez-vous par mois', ar: 'موعد شهريًا' } },
      { id: 'script', type: 'toggle', price: 25000, per: 'once', name: { fr: 'Script de vente et réponses aux objections', ar: 'سيناريو البيع والرد على الاعتراضات' } },
      { id: 'crm', type: 'toggle', price: 35000, per: 'once', name: { fr: 'Mise en place du CRM', ar: 'إعداد نظام CRM' } },
      { id: 'training', type: 'qty', max: 10, price: 40000, per: 'once', name: { fr: 'Formation de votre équipe, par jour', ar: 'تدريب فريقك، لليوم الواحد' } },
    ],
  },
  {
    id: 'web',
    name: { fr: 'Création de sites web', ar: 'تصميم المواقع' },
    desc: {
      fr: 'De la page de vente à la boutique en ligne, pensé pour le mobile.',
      ar: 'من صفحة البيع إلى المتجر الإلكتروني، مصمَّم للهاتف أولًا.',
    },
    formulas: [
      {
        id: 'landing', price: 30000, per: 'once',
        name: { fr: 'Landing page', ar: 'صفحة هبوط' },
        points: {
          fr: ['Une page de vente', 'Formulaire et WhatsApp', 'Livrée en 5 à 7 jours'],
          ar: ['صفحة بيع واحدة', 'استمارة وواتساب', 'التسليم خلال 5 إلى 7 أيام'],
        },
      },
      {
        id: 'showcase', price: 70000, per: 'once',
        name: { fr: 'Site vitrine', ar: 'موقع تعريفي' },
        points: {
          fr: ["Jusqu'à 6 pages", 'Design sur mesure', 'Référencement de base', 'Livré en 2 à 3 semaines'],
          ar: ['حتى 6 صفحات', 'تصميم خاص بك', 'تهيئة SEO أساسية', 'التسليم خلال 2 إلى 3 أسابيع'],
        },
      },
      {
        id: 'shop', price: 120000, per: 'once',
        name: { fr: 'Boutique en ligne', ar: 'متجر إلكتروني' },
        points: {
          fr: ['Catalogue et panier', 'Paiement à la livraison', 'Livraison par wilaya', 'Livrée en 3 à 5 semaines'],
          ar: ['كتالوج وسلة شراء', 'الدفع عند الاستلام', 'التوصيل حسب الولاية', 'التسليم خلال 3 إلى 5 أسابيع'],
        },
      },
      {
        id: 'custom', price: 250000, per: 'once', from: true,
        name: { fr: 'Plateforme sur mesure', ar: 'منصة حسب الطلب' },
        points: {
          fr: ['Espace client, réservation, B2B', 'Cahier des charges inclus', 'Prix ferme après étude'],
          ar: ['فضاء زبائن، حجز، B2B', 'دفتر الشروط مشمول', 'السعر النهائي بعد الدراسة'],
        },
      },
    ],
    options: [
      { id: 'hosting', type: 'toggle', price: 18000, per: 'once', name: { fr: 'Domaine et hébergement, 1 an', ar: 'اسم النطاق والاستضافة لسنة' } },
      { id: 'bilingual', type: 'toggle', price: 20000, per: 'once', name: { fr: 'Version arabe et française', ar: 'نسخة بالعربية والفرنسية' } },
      { id: 'cib', type: 'toggle', price: 40000, per: 'once', needs: ['shop', 'custom'], name: { fr: 'Paiement CIB et Edahabia', ar: 'الدفع ببطاقة CIB والذهبية' }, hint: { fr: 'Avec boutique ou plateforme', ar: 'مع المتجر أو المنصة' } },
      { id: 'delivery', type: 'toggle', price: 25000, per: 'once', needs: ['shop', 'custom'], name: { fr: 'Connexion à votre société de livraison', ar: 'الربط مع شركة التوصيل' }, hint: { fr: 'Avec boutique ou plateforme', ar: 'مع المتجر أو المنصة' } },
      { id: 'seo', type: 'toggle', price: 25000, per: 'once', name: { fr: 'Référencement local Google', ar: 'تحسين الظهور المحلي في Google' } },
      { id: 'care', type: 'toggle', price: 10000, per: 'month', name: { fr: 'Maintenance et mises à jour', ar: 'صيانة وتحديثات' } },
    ],
  },
];
