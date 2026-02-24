import { ArrowRight, ExternalLink } from "lucide-react";
import React from "react";
import WorldMap from "@/components/WorldMap";
import Image from "next/image";

export default function Home() {
  return (
    <main className="travel-page">
      <div aria-hidden className="travel-blob travel-blob-one" />
      <div aria-hidden className="travel-blob travel-blob-two" />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="travel-card p-7 sm:p-10">
          <p className="travel-eyebrow mb-4">Tabidea / Founder Story</p>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--travel-night)] sm:text-6xl">
            Hello, Explorer.
          </h1>
          <p className="mt-5 text-xl font-semibold text-[var(--travel-ink-soft)] sm:text-2xl">
            心の奥にある「行きたい」を、一生モノの体験へ。
          </p>
          <p className="mt-6 leading-relaxed text-[var(--travel-ink)]">
            Tabidea（タビデア）を見つけてくれてありがとうございます。
            <br className="hidden sm:block" />
            開発者の ともきち です。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://tabide.ai"
              className="travel-btn-primary"
            >
              Tabidea で旅を創る
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/@tomokichi178694"
              target="_blank"
              rel="noopener noreferrer"
              className="travel-btn-secondary"
            >
              𝕏 で開発の裏側を見る
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <aside className="travel-card travel-card-accent p-7 sm:p-9">
          <p className="travel-eyebrow">Core Message</p>
          <p className="mt-4 text-2xl font-bold leading-tight text-[var(--travel-night)]">
            AIに「最適化」されない、
            <br />
            あなただけの旅を。
          </p>
          <p className="mt-5 leading-relaxed text-[var(--travel-ink)]">
            計画のワクワク感を壊さずに、面倒なノイズだけを削ぎ落とす。
            その先で、旅の偶然や気まぐれを楽しめる余白を残すのがTabideaの設計思想です。
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--travel-ink-soft)]">
            <li>• 旅の主役は「効率」ではなく、感情と直感。</li>
            <li>• 技術は提案するだけで、決定するのはあなた自身。</li>
            <li>• 予定変更を歓迎する、しなやかな旅の相棒。</li>
          </ul>
        </aside>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="travel-card p-7 sm:p-9">
          <h2 className="text-2xl font-bold text-[var(--travel-night)]">
            旅の計画は、本番と同じくらい面白い時間。
          </h2>
          <div className="mt-5 space-y-5 leading-relaxed text-[var(--travel-ink)]">
            <p>
              旅行の計画を立てる時間。それは「どこに行こう」「何を食べよう」と想像を膨らませる、旅の本番と同じくらいワクワクする時間です。
            </p>
            <p>
              でも現実は、無数のサイトを行き来して情報をまとめる作業に追われ、出発前に疲弊してしまうことも少なくありません。さらに、調べるのが苦手なせいで、帰ってきてから「こんな素敵な場所があったなんて」と後悔するのもすごく悔しかったんです。
            </p>
          </div>
        </article>
        <article className="travel-card travel-card-soft p-7 sm:p-9">
          <h2 className="text-2xl font-bold text-[var(--travel-night)]">
            だからこそ、全部をAIに委ねない。
          </h2>
          <div className="mt-5 space-y-5 leading-relaxed text-[var(--travel-ink)]">
            <p>
              現在存在するAIツールは「いかに効率よく回るか」という最適化を重視しています。しかし、無機質に最適化された完璧なスケジュールは、旅の醍醐味である「偶然の出会い」や「気まぐれな予定変更」の余白を奪ってしまいます。
            </p>
            <p className="text-lg font-semibold text-[var(--travel-night)]">
              技術はあくまで「提案」するだけで、「決定」するのはあなた自身。
            </p>
            <p>
              Tabideaは、あなたの直感を引き出す鏡のような相棒を目指して生まれました。
            </p>
          </div>
        </article>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <article className="travel-card p-7 sm:p-9 lg:col-span-1">
          <h2 className="text-2xl font-bold text-[var(--travel-night)]">
            Tabi × Idea × Deai
          </h2>
          <div className="mt-5 space-y-5 leading-relaxed text-[var(--travel-ink)]">
            <p>
              Tabideaという名前には、日常を越える<strong>「旅（Tabi）」</strong>、対話から生まれる<strong>「アイデア（Idea）」</strong>、そして鮮やかな偶然の<strong>「出会い（Deai）」</strong>という3つの意味を込めています。
            </p>
            <p>
              ドメイン
              <code className="mx-1 rounded bg-[var(--travel-cream)] px-2 py-1 font-mono text-sm text-[var(--travel-night)]">
                tabide.ai
              </code>
              は、日本語の「旅先で（tabide）」と「愛（ai）」を重ねた言葉です。
            </p>
          </div>
        </article>
        <article className="travel-card travel-card-night p-7 sm:p-9 lg:col-span-2">
          <h2 className="text-2xl font-bold text-[var(--travel-cream)]">
            「計画」から「一生の思い出」へ。
          </h2>
          <div className="mt-5 space-y-5 leading-relaxed text-[var(--travel-cream-soft)]">
            <p>
              Tabideaは、単なる旅行前の計画ツールで終わるつもりはありません。旅行中もあなたに寄り添い、旅行後には、その記録が一生色褪せない「思い出のしおり」として残る場所に育てていきます。
            </p>
            <p>
              私の最大の野望は、「楽しさの連鎖」が生まれるエコシステムを作ることです。あなたが作った旅のしおりが次の誰かのインスピレーションになり、新しい旅の種になっていく。そんな、旅人たちの熱量と思い出が交差するプラットフォームを目指しています。
            </p>
          </div>
        </article>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="travel-card p-7 sm:p-9 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <div className="flex-1 order-2 sm:order-1">
            <p className="travel-eyebrow">Profile</p>
            <h3 className="mt-3 text-3xl font-bold text-[var(--travel-night)]">ともきち</h3>
            <p className="mt-2 text-sm font-medium tracking-wide text-[var(--travel-coral-deep)]">
              トラベラー / 開発者
            </p>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--travel-ink)] sm:text-base">
              <p>
                これまでアジア、ヨーロッパ、中東など11カ国・20都市以上を訪問（バンコク、バラナシ、パリ、カッパドキア、カイロ、サントリーニ島など）。
              </p>
              <p>
                実は私自身、行き先の都市だけ決めて、あとは当日の気分で動く無計画派の旅人です。綿密に予定を立てていても、面白そうな路地裏やローカル食堂の匂いに誘われたら、予定をすべて破棄してそっちに行ってしまうタイプ。有名な観光地をスタンプラリーのように巡るより、その街の生活に溶け込むような偶然の出会いを愛しています。
              </p>
            </div>
          </div>
          <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 relative rounded-full overflow-hidden border-4 border-white shadow-xl order-1 sm:order-2 self-center sm:self-start object-center">
            <Image
              src="/profile.png"
              alt="ともきち"
              fill
              className="object-cover"
            />
          </div>
        </article>

        <article className="travel-card p-7 sm:p-9">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="text-2xl font-bold text-[var(--travel-night)]">Travel Footprint</h3>
            <p className="rounded-full bg-[var(--travel-cream)] px-3 py-1 text-xs font-semibold text-[var(--travel-coral-deep)]">
              11 Countries / 20+ Cities
            </p>
          </div>
          <WorldMap />
          <div className="mt-8 grid grid-cols-1 gap-6 text-sm sm:grid-cols-2">
            <div>
              <h4 className="flex items-center gap-2 font-bold text-[var(--travel-night)]">
                <span className="city-dot city-dot-visited" />
                Visited
              </h4>
              <p className="mt-2 leading-relaxed text-[var(--travel-ink-soft)]">
                バンコク, ハノイ, ニューデリー, アグラ, ジャイプル, バラナシ, 仁川, パリ, バルセロナ, マドリード, トレド, ブリュッセル, イスタンブール, カッパドキア, カイロ, アスワン, アブシンベル, アテネ, ピレウス, サントリーニ島, 上海
              </p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-bold text-[var(--travel-night)]">
                <span className="city-dot city-dot-next" />
                Next Destinations
              </h4>
              <p className="mt-2 leading-relaxed text-[var(--travel-ink-soft)]">
                クアラルンプール, シンガポール, バリ島, ジョグジャカルタ
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="mt-8">
        <div className="travel-card travel-card-final p-7 text-center sm:p-10">
          <p className="text-sm font-semibold tracking-[0.18em] text-[var(--travel-cream-soft)]">
            NEXT JOURNEY
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-xl font-semibold leading-relaxed text-[var(--travel-cream)] sm:text-2xl">
            「次はどこへ行こう」を、あなたらしい旅のかたちに。
          </p>
        </div>
      </section>

      <footer className="text-center text-gray-300 mt-16">
        <p>
          &copy; 2025-{new Date().getFullYear()}
          Tabidea. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
