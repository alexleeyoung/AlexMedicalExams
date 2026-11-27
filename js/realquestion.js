let questions = [
    
    {
        number: 1, 
        pic: '../photos/img1.jpg', 
        question: 'Qu’est ce que c’est ?', 
        answer: 'Un pese bébé', 
        options:[  
            'Le spiromètre',
            'Chauffe bibron',
            'Un pese bébé',
            'Apparail de la phototherapie'
            
            ]
    },

    {
        number: 2, 
        pic: '../photos/img2.jpg', 
        question: 'Qu’est ce que c’est ?', 
        answer: 'Chauffe bibron', 
        options: [
        'Ventilateur pédiatrique',
        'Incubateurs néonataux',
        'Toises',
        'Chauffe bibron'
        
        ]
    },
{
        number: 3, 
        pic: '../photos/img3.jpg',
        question: 'Le spiromètre est utilisé pour lévaluation et le suivi d’une pathologie chronique fréquente en pédiatrie. De quelle pathologie sagit-il?',
        answer: 'astheme', 
        options : [
            'la mucoviscidose',
            'le cancer du poumon ',
            'astheme',
           
            'Toutes les réponses sus citées sont fausses'

        ]
    },{
        number: 4, 
        pic: '../photos/img4.jpg', 
        question: 'Qu’est ce que c’est ?',
        answer: 'Apparail de la phototherapie', 
        options : [
            'Appareils pour audiométrie',
            'Simulateurs pédiatriques',
            'Immobilisations orthopédiques',
            'Apparail de la phototherapie'

        ]
    },{
        number: 5, 
        pic: '../photos/img13.jpg',
        question: 'Cette fillette a des traits de visage particuliers. Est-ce ?',
        answer: 'Une trisomie', 
        options : [
            'Normal',
            'Une thalassémie',
            'Une trisomie',
            
            'B et C sont justes'

        ]
    },{
        number: 6, 
        pic: '../photos/img5.jpg',
        question: 'Ce nouveau né a quelques minutes de vie. Que présente t-il au sommet du crâne ?',
        answer: 'Une bosse séro sanguine', 
        options : [
            'Une bosse séro sanguine',
            'Un céphalhématome',
            'Une malformation congénitale',
            
            
            'Toutes les réponses sus citées sont fausses'

        ]
    }, 
    {
        number: 7, 
        question: 'Voici un autre nouveau né. Que présente t-il au sommet du crâne ?',
        pic: '../photos/img7.jpg',
        
        answer: 'Un céphalhématome bilateral', 
        options : [
            'Une bosse séro sanguine',
            'Une malformation congénitale',
            'Un céphalhématome bilateral',
            
            'Toutes les réponses sus citées sont fausses'

        ]
    },  
    {
        number: 8, 
        question: 'Quels réflexes archaïques sont testés dans cette situation ?',
        pic: '../photos/img8.jpg',
        answer: 'a et b sont just', 
        options : [
            'grasping des doigts',
            'Reflexe de succion',
            'a et b sont just',
            
            'Toutes les réponses sus citées sont fausses'

        ]
    },  

    {
        number: 9, 
        question: 'Quels réflexes archaïques sont testés dans cette situation ?', 
        pic: '../photos/img9.png',
        answer: 'grasping des doigts', 
        options : [
            'grasping des doigts',
            'Reflexe de succion',
            'a et b sont justes',
            
            'Toutes les réponses sus citées sont fausses'

        ]
    },
    {
        number: 10, 
        question: 'Quel réflexe archaïque est testé dans cette situation?', 
        pic: '../photos/img10.jpg',
        answer: 'Réflexe de njambement', 
        options: [
            'Est une douleur liée à la mise en tension brutale des voies biliaires', 
            'Siege le plus souvent au niveau de lhypochondre droit.',
            'Réflexe de njambement',
          
            'Toutes les réponses sus citées sont fausses'
        ]
     },


    {
        number: 11, 
        question: 'Cet ASP est pratiqué chez un nouveau-né maintenu en en position verticale. A quoi pensez-vous ?',
        pic: '../photos/img11.jpg', 
        answer: 'OCLUSION INTESTINAL', 
        options: [
        'pathologie de la vésicule biliaire et du pancréas',
        'OCLUSION INTESTINAL',
        'A et B sont justes',
       
        'Toutes les réponses sus citées sont fausses'
        ]
    },
    {
        number: 12, 
        question: 'Regardez ce nouveau né. Est-il né :',
        pic: '../photos/img15.jpg', 
        answer: 'Post mature', 
        options: [
        'Prématuré',
        'A terme',
        'A et B sont justes',
       
        'Post mature'
        ]
    },
    {
        number: 13, 
        question: 'Ce nouveau né est placé sous lumière bleue. Pourquoi ?Regardez ce nouveau né. Est-il né :',
        pic: '../photos/img16.jpg', 
        answer: 'Pour trt d’ictére', 
        options: [
        'Pour trt d’ictére',
        'pour trt de gna',
        'Pour trt d’anemie',
       
        'pour trt d’asthme'
        ]
    },
    {
        number: 14, 
        question: 'Regardez ces 3 enfants et faites les correspondances : 1- Nouveau né normal 2- Hypothyroïdie  3- Hyperthyroïdie  :',
        pic: '../photos/img17.jpg', 
        answer: '1-A.2-B.3-C', 
        options: [
        '1-A.2-B.3-C',
        '1-B.2-A.3-C',
        '1-C.2-A.3-B',
       
        '1-C.2-B.3-A'
        ]
    },
    {
        number: 15, 
        question: 'Regardez ces 3 enfants et faites les correspondances : 1 État nutritionnel normal . 2 Marasme . 3 Kwashiorkor   :',
        pic: '../photos/img18.jpg', 
        answer: '1-B.2-C.3-A', 
        options: [
        '1-A.2-B.3-C',
        '1-B.2-A.3-C',
        '1-B.2-C.3-A',
       
        '1-C.2-B.3-A'
        ]
    },
    {
        number: 16,
        question: 'Observez lattitude en opisthotonos de ce nouveau né. Laccouchement a eu lieu à domicile et le cordon ombilical coupé avec un couteau de cuisine.:',
        pic: '../photos/img19.jpg', 
        answer: 'Un Tétanos néonatal', 
        options: [
        'Une asphyxie néonatale',
        'Une méningite néonatale',
        'Un Tétanos néonatal',
       
        
        'Une Hyperthyroïdie congénitale'
        ]
    },
    {
        number: 17,
        question: 'Observez ce nourrisson âgé de 2 mois. Sa dermatose a débuté par un érythème fessier ainsi qu’un érythème du cuir chevelu puis s’est étendu.Quel est votre diagnostic ?:',
        pic: '../photos/img20.jpg', 
        answer: 'LEINER MOUSSOUS', 
        options: [
        'PRURIT',
        'LEINER MOUSSOUS',
        'MALADIE DE KAWASAKI',
       
        
        'RASH CUTANEE'
        ]
    },
    {
        number: 18,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img21.jpg', 
        answer: 'RACHITISM CARANCIELLE', 
        options: [
        'KAWASHIORKOR',
        'MARASME',
        'RACHITISM CARANCIELLE',
       
        
        'METASTASE OSSEUSE'
        ]
    },
    {
        number: 19,
        question: '• Garçon, 1 mois • Vomissements alimentaires, postprandiaux, en jet • Appétit conservé • Constipation • Ondes péristaltiques à jour frisant • Signes de déshydratation Quel est votre diagnostic:',
        pic: '../photos/img22.jpg', 
        answer: 'stenose hypertrophique du pylore', 
        options: [
        'stenose hypertrophique du pylore',
        'hernie diaphragmatique',
        'oclusion intestinal',
       
        
        'maladie de hirschsprung'
        ]
    },
    {
        number: 20,
        question: 'Un nouveau-né à terme pesant 3200g, présente à une minute de vie une cyanose sous air, un battement des ailes du nez, une FR à 80/mn, une FC à 150/mn. Les bruits du cœur sont déviés à droite. L’abdomen est rétracté, l’hémithorax gauche est globuleux. Quel est votre diagnostic ?:',
        pic: '../photos/img23.jpg', 
        answer: 'hernie diaphragmatique', 
        options: [
        'stenose hypertrophique du pylore',
        'hernie diaphragmatique',
        'oclusion intestinal',
       
        
        'maladie de hirschsprung'
        ]
    },
    {
        number: 21,
        question: 'Cet ASP est pratiqué chez un nouveau-né maintenu en en position verticale. A quoi pensez-vous ?:',
        pic: '../photos/img24.jpg', 
        answer: 'oclusion intestinal', 
        options: [
        'stenose hypertrophique du pylore',
        'hernie diaphragmatique',
        'oclusion intestinal',
       
        
        'maladie de hirschsprung'
        ]
    },
    {
        number: 22,
        question: 'Regardez le visage de cette enfant âgée de 11 ans. La chimie des urines a montré: Protéines (++++) Sang (-) A quel diagnostic pensez vous?:',
        pic: '../photos/img25.jpg', 
        answer: 'sdr nephrotique', 
        options: [
        'sdr néphrétique',
        'insuffisance cardiaque',
        'piqure d’insecte',
       
        
        'sdr nephrotique'
        ]
    },
    {
        number: 23,
        question: 'Cette fillette a des traits de visage particuliers. Est-ce ?:',
        pic: '../photos/img26.jpg', 
        answer: 'Une trisomie', 
        options: [
        'Syndrome de klinefelter',
        'Une thalassémie',
        'Normale',
       
        
        'Une trisomie'
        ]
    },
    {
        number: 24,
        question: 'Ce nourrisson présente une malformation congénitale appelée "bec de lièvre" Quel est le nutriment dont la carence chez la femme enceinte peut entraîner ce genre d;anomalie chez le fœtus?:',
        pic: '../photos/img27.jpg', 
        answer: 'acide folique', 
        options: [
        'cobalamine',
        'le fer',
        'acide folique',
       
        
        'vitamine D'
        ]
    },
    {
        number: 25,
        question: 'Un nourrisson âgé de 5 mois est hospitalisé pour pyélonéphrite. L;échographie retrouve une importante dilatation des cavités pyélocalicielle droites. L’UIV montre l;image suivante. Quel est votre diagnostic ?:',
        pic: '../photos/img28.jpg', 
        answer: 'sdr de la jonction Pyélo ureteral', 
        options: [
        'torsion de l’ovaire',
        'hernie inguinale ',
        'sdr de la jonction Pyélo ureteral',
       
        
        'reflux urétéro vésical'
        ]
    },
    {
        number: 26,
        question: 'Un nourrisson âgé de 19 mois tousse et fait de la fièvre. Un télé thorax est pratiqué. Quel est votre diagnostic ?:',
        pic: '../photos/img29.jpg', 
        answer: 'pneumonie', 
        options: [
        'epanchement pleural',
        'pneumonie',
        'atelectasie pulmonaire',
       
        
        'Tbc pulmonaire'
        ]
    },
    {
        number: 27,
        question: 'Un garçon âgé de 12 ans tousse depuis 1 mois, présente un amaigrissement de 3 kg et des sueurs nocturnes. Voici son télé thorax. A quoi pensez-vous ?:',
        pic: '../photos/img30.jpg', 
        answer: 'Tbc pulmonaire', 
        options: [
        'epanchement pleural',
        'pneumonie ',
        'atelectasie pulmonaire',
       
        
        'Tbc pulmonaire'
        ]
    },
    {
        number: 28,
        question: 'Ce signe clinique oculaire se voit dans certaines pathologies telles que la galactosémie ou une embryo foetopathie. De quel signe s;agit-il ?:',
        pic: '../photos/img31.jpg', 
        answer: 'catarate', 
        options: [
        'Ictère',
        'catarate',
        'glaucome',
       
        
        'hic'
        ]
    },
    {
        number: 29,
        question: 'Cet enfant présente un regard en coucher de soleil.A quoi pensez-vous ?:',
        pic: '../photos/img32.jpg', 
        answer: 'hic', 
        options: [
        'Ictère',
        'catarate',
        'glaucome',
       
        
        'hic'
        ]
    },
    {
        number: 30,
        question: 'Ce nourrisson âgé de 2 ans présente une altération importante de l;état général, une masse abdominale donnant le contact lombaire à gauche et une tuméfaction des deux yeux.Quel est votre diagnostic ?:',
        pic: '../photos/img33.jpg', 
        answer: 'neuroblastome', 
        options: [
        'pneumopéritoine',
        'hépatomégalie ',
        'nephroblastome',
       
        
        'neuroblastome'
        ]
    },
    {
        number: 31,
        question: 'Un nourrisson âgé de 19 mois originaire de Bouira est hospitalisé pour Fièvre évoluant depuis 2 mois L’examen clinique montre une pâleur intense quelques pétéchies sur le dos et les membres inférieurs.une splénomégalie de type IV une hépatomégalie                Bilan; GB 3500/mm3; Hb; 4g/dL;Plaquettes; 35000/mm3; VS;110mm.Quel est votre diagnostic ?:',
        pic: '../photos/img34.jpg', 
        answer: 'leishmaniose viscérale', 
        options: [
        'leishmaniose viscérale',
        'hépatomégalie',
        'nephroblastome',
       
        
        'neuroblastome'
        ]
    },
    {
        number: 32,
        question: 'Le pédiatre effectue la manœuvre d;Ortolani. Que recherche-t-il ?:',
        pic: '../photos/img35.jpg', 
        answer: 'Luxation', 
        options: [
        'paraplégie',
        'Luxation',
        'cyphose dorsale',
       
        
        'genu varum'
        ]
    },
    {
        number: 33,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img36.jpg', 
        answer: 'Hippocratisme digital', 
        options: [
        'Hippocratisme digital',
        'polyarthrite rhumatoïde ',
        'pseudo-kyste',
       
        
        'dysmorphie congénitale'
        ]
    },
    {
        number: 34,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img37.jpg', 
        answer: 'nephroblastome', 
        options: [
        'pneumopéritoine',
        'hépatomégalie ',
        'nephroblastome',
       
        
        'neuroblastome'
        ]
    },
    {
        number: 35,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img38.jpg', 
        answer: 'Abcès du poumon', 
        options: [
        'cancer du poumon',
        'Abcès du poumon',
        'tuberculose',
       
        
        'hydro-pneumothorax'
        ]
    },
    {
        number: 36,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img39.jpg', 
        answer: 'impetigo', 
        options: [
        'impetigo',
        'varicelle ',
        'rougeolle',
       
        
        'rubeole'
        ]
    },
    {
        number: 37,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img40.jpg', 
        answer: 'rubeole', 
        options: [
        'impetigo',
        'varicelle ',
        'rougeolle',
       
        
        'rubeole'
        ]
    },
    {
        number: 38,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img41.jpg', 
        answer: 'rougeolle', 
        options: [
        'impetigo',
        'varicelle ',
        'rougeolle',
       
        
        'rubeole'
        ]
    },
    {
        number: 39,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img43.jpg', 
        answer: 'dermatite atopique', 
        options: [
        'dermatite séborrhéique',
        'dermatite atopique',
        'rougeolle',
       
        
        'rubeole'
        ]
    },
    {
        number: 40,
        question: 'Quel est votre diagnostic ?:',
        pic: '../photos/img44.jpg', 
        answer: 'reflux vesico ureteral', 
        options: [
        'lithiase urinaire',
        'nephroblastome',
        'reflux vesico ureteral',
       
        
        'GNA'
        ]
    },
    
    {
        number: 41, 
        question: 'Quels réflexes archaïques sont testés dans cette situation ?',
        pic: '../photos/img45.jpg',
        answer: 'réflexe des points cardinaux', 
        options : [
            'grasping des doigts',
            'Reflexe de succion',
            'réflexe des points cardinaux',
            
            'Toutes les réponses sus citées sont fausses'

        ]
    },
    {
        number: 42, 
        question: 'Quels réflexes archaïques sont testés dans cette situation ?',
        pic: '../photos/img46.jpg',
        answer: 'Reflexe de succion', 
        options : [
            'grasping des doigts',
            'Reflexe de succion',
            'réflexe des points cardinaux',
            
            'Toutes les réponses sus citées sont fausses'

        ]
    }
    
    
    


   

]


