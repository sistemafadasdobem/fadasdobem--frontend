import {
  ArticleHero,
  AudioPlayer,
  ArticleProse,
  ArticleFaq,
  PostSidebar,
  ActionBar,
  Reactions,
  BannerFinalCta,
  RelatedPosts,
} from '@/components/organisms';
import { ArticleToc } from '@/components/molecules/ArticleToc';
import { PostTags } from '@/components/molecules/PostTags';
import { OrnamentDivider } from '@/components/atoms/OrnamentDivider';
import styles from './BlogPostTemplate.module.css';
import '@/styles/blog-post-mobile.css';

export function BlogPostTemplate({ post }) {
  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <ArticleHero
          breadcrumbs={post.breadcrumbs}
          category={post.category}
          categoryVariant={post.categoryVariant}
          title={post.title}
          author={post.author}
          readTime={post.readTime}
          date={post.date}
        />

        <div className={styles.grid}>
          <div className={styles.contentCol}>
            <p className={styles.lead}>{post.dek}</p>
            <AudioPlayer duration={post.audioDuration} />
            <ArticleToc items={post.toc} />
            <ActionBar />
            <ArticleProse />

            <div className={styles.preFaqMobile}>
              <OrnamentDivider />
              <PostSidebar variant="online" onlineCount={post.onlineCount} />
            </div>

            <ArticleFaq items={post.faq} intro={post.faqIntro} />
            <PostTags tags={post.postTags} />

            <div className={styles.footerActions}>
              <ActionBar variant="footer" showSocial />
            </div>

            <Reactions />
          </div>

          <div className={styles.sidebarCol}>
            <PostSidebar
              onlineCount={post.onlineCount}
              categories={post.categories}
              popularTags={post.popularTags}
            />
          </div>
        </div>
      </div>

      <div className={styles.mobileMarketing}>
        <PostSidebar variant="primeira" onlineCount={post.onlineCount} />
      </div>

      <div className={styles.relatedWrap}>
        <RelatedPosts posts={post.related} subtitle="Outros artigos pra você" />
      </div>

      <div className={styles.bannerWrap}>
        <BannerFinalCta />
      </div>
    </article>
  );
}
