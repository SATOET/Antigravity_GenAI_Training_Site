export const translations = {
    en: {
        hero: {
            title: "Super Beginner Course",
            subtitle: "Build a Web App in 1 Day!",
            desc: "Even with zero programming experience, you can build a web app using Generative AI. Create a 'Bakery Cost Calculation App' and deploy it in just one day.",
            cta: "Apply for Training"
        },
        curriculum: {
            title: "1-Day Curriculum",
            modules: [
                { title: "01. Database Design", desc: "Define the data structure for ingredients and recipes." },
                { title: "02. ID Auth & Logic", desc: "Implement secure login and cost calculation logic." },
                { title: "03. Architecture & Microservices", desc: "Understand the basics of modern app architecture." },
                { title: "04. Deploy & Security", desc: "Deploy to the cloud and ensure basic security." }
            ]
        },
        form: {
            title: "Training Application",
            name: "Full Name",
            company: "Company Name",
            email: "Email Address",
            experience: "Programming Experience",
            expOptions: {
                beginner: "None (First time)",
                intermediate: "A little (Self-taught)",
                advanced: "Experienced"
            },
            motivation: "Motivation / Questions",
            submit: "Submit Application",
            submitting: "Submitting...",
            successTitle: "Application Received!",
            successMsg: "Thank you, {name}. We will be in touch shortly.",
            submitAnother: "Submit another application"
        }
    },
    jp: {
        hero: {
            title: "超初級コース",
            subtitle: "1日でWebアプリを開発！",
            desc: "プログラミング経験ゼロでも大丈夫。生成AIを活用して「パン屋さんの原価計算アプリ」を1日で開発・公開します。",
            cta: "研修に申し込む"
        },
        curriculum: {
            title: "1日完結カリキュラム",
            modules: [
                { title: "１．生成AIで要件定義", desc: "生成AIの基本的な使い方とWebアプリケーション開発の要である「要件定義」について学びます。" },
                { title: "２．プログラミング基礎", desc: "3層コンピューティング/HTML/CSS/JavaScriptの基本を、AIと講師のサポートを受けながら実践的に学びます。" },
                { title: "３．開発環境セットアップ", desc: "VSCode・Claude・GitHubなど、必要なツールをインストールして設定します。ツールの概念についても学びます。" },
                { title: "４．生成AIでアプリ開発", desc: "「パン屋さん原価計算アプリ」を実際に開発します。講師のサポートを受けながら進めます。" },
                { title: "５．Web公開", desc: "作成したアプリをRenderを使ってインターネット上に公開します。" }
            ]
        },
        form: {
            title: "研修のお申込み",
            name: "氏名",
            company: "会社名",
            email: "メールアドレス",
            experience: "プログラミング経験",
            expOptions: {
                beginner: "なし (初めて)",
                intermediate: "少しあり (独学など)",
                advanced: "あり (実務経験者)"
            },
            motivation: "志望動機・ご質問",
            submit: "申し込む",
            submitting: "送信中...",
            successTitle: "申し込みを受け付けました！",
            successMsg: "{name}様、ありがとうございます。追ってご連絡いたします。",
            submitAnother: "別の申し込みをする"
        }
    }
}
