import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ActionLink } from "@/components/inner-pages/action-link";
import { ResumeCopyEmail, ResumeNavigation } from "@/components/inner-pages/resume-controls";
import { about, contactActions, contract, education, experience, introContact, recommendations, skills, stack, work } from "@/components/inner-pages/resume-data";
import { SiteHeader } from "@/components/navigation/site-header";
import { SourceImage, type SourceAssetId } from "@/components/media/source-image";
import { PhArrowUp, PhArrowUpRight, PhDownloadSimple, PhDribbbleLogo, PhLinkedinLogo, PhLinkSimple, PhMapPin } from "@/components/icons/phosphor";
import { ResumeSurface } from "./resume-surface";
import "./resume.css";
import { socialImages } from "../social-images";

export const metadata: Metadata = { title: "Resume \u2022 Designer & Developer \u2022 Kate Pearzel", ...socialImages("resume") };

const email = "hello@katepearzel.com";

function ResumeSection({ id, title, children, action, className = "" }: {
  id: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={"resume-section " + className} tabIndex={-1} aria-labelledby={id + "-title"}>
      <div className="resume-inner">
        <div className="resume-heading">
          <h2 id={id + "-title"}>{title}</h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

type TimelineEntry = (typeof experience)[number] | (typeof contract)[number] | typeof education;

function ResumeTimeline({ items, academic = false }: { items: readonly TimelineEntry[]; academic?: boolean }) {
  return (
    <div className="resume-timeline">
      {items.map(item => (
        <article className="resume-timeline-entry" key={item.title}>
          <div className="resume-entry-heading">
            <div className="resume-entry-location">
              <span className="resume-place"><PhMapPin className="resume-place-icon" />{item.location}</span>
              {academic && <span>{item.date}</span>}
            </div>
            <div className="resume-entry-name">
              <SourceImage asset={item.asset as SourceAssetId} className="resume-employer-mark" />
              <h3>{item.title}</h3>
              {!academic && <span className="resume-date">{item.date}</span>}
            </div>
            <p className="resume-entry-role">{item.role}</p>
          </div>
          {academic
            ? <p className="resume-copy">{item.body[0]}</p>
            : <ul className="resume-bullets resume-copy">{item.body.map(copy => <li key={copy}>{copy}</li>)}</ul>}
        </article>
      ))}
    </div>
  );
}

export default function ResumePage() {
  return (
    <ResumeSurface>
      <SiteHeader />
      <ResumeNavigation />
      <main id="main-content" className="resume-content" tabIndex={-1}>
        <section id="intro" className="resume-intro" tabIndex={-1} aria-labelledby="resume-name">
          <div className="resume-inner">
            <div className="resume-profile">
              <div className="resume-profile-info">
                <SourceImage asset="asset-034" className="resume-portrait" alt="Kate Pearzel Cayabyab" sizes="155px" />
                <div className="resume-profile-title">
                  <div>
                    <h1 id="resume-name">Kate Pearzel Cayabyab</h1>
                    <p>Web designer &amp; Developer</p>
                  </div>
                  <p className="resume-profile-meta resume-place"><PhMapPin className="resume-place-icon" />Philippines</p>
                  <p className="resume-profile-meta resume-available">Available for work</p>
                </div>
              </div>
              <div className="resume-profile-actions">
                <a href="https://www.katepearzel.com/"><PhLinkSimple /> Visit my portfolio</a>
                <a href="/media/documents/kate-pearzel-cayabyab-cv.pdf" download target="_blank" data-source-asset="asset-294">
                  <PhDownloadSimple className="resume-download-icon" /> Download my cv
                </a>
              </div>
            </div>
            <div className="resume-profile-links">
              <ResumeCopyEmail email={email} />
              <div className="resume-profile-socials">
                <a href="https://dribbble.com/createwithkate"><PhDribbbleLogo className="resume-inline-icon" />Dribbble</a>
                <a href="https://www.linkedin.com/in/kate-pearzel-cayabyab-aa7609177/"><PhLinkedinLogo className="resume-inline-icon" />LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
        <ResumeSection id="about" title="About me" className="resume-about">
          <div className="resume-about-copy resume-copy">{about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </ResumeSection>
        <ResumeSection id="work" title="Some of previous works" action={<a className="resume-view-work" href="/work"><PhArrowUpRight />View all</a>}>
          <div className="resume-work-grid">
            {work.map(project => (
              <a className="resume-work-card" key={project.title} href={project.href}>
                <div className="resume-work-media" aria-hidden="true"><SourceImage asset={project.asset as SourceAssetId} className="source-cover" sizes="(min-width: 810px) 340px, calc(50vw - 26px)" /></div>
                <div className="resume-work-content">
                  <div><h3>{project.title}</h3><PhArrowUpRight /></div>
                  <p>{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </ResumeSection>
        <ResumeSection id="experience" title="Full Time Experience"><ResumeTimeline items={experience} /></ResumeSection>
        <ResumeSection id="contract" title="Contract Work (UK & US) | Independent Web Consultant"><ResumeTimeline items={contract} /></ResumeSection>
        <ResumeSection id="education" title="Education"><ResumeTimeline items={[education]} academic /></ResumeSection>
        <ResumeSection id="skills" title="Skills">
          <ul className="resume-skills" role="list">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </ResumeSection>
        <ResumeSection id="stack" title="Stack">
          <ul className="resume-stack" role="list">
            {stack.map(tool => (
              <li key={tool.title}>
                <a href={tool.href}>
                  <span className="resume-stack-icon" aria-hidden="true"><SourceImage asset={tool.asset as SourceAssetId} /></span>
                  <span>
                    <span className="resume-tool-name">{tool.title}<PhArrowUpRight /></span>
                    <small>{tool.description}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </ResumeSection>
        <ResumeSection id="recommendations" title="Recommendations">
          <div className="resume-timeline">
            {recommendations.map(item => (
              <figure className="resume-timeline-entry" key={item.title}>
                <figcaption className="resume-entry-heading">
                  <h3>{item.title}</h3>
                  <p className="resume-entry-role">{item.role}</p>
                </figcaption>
                <blockquote className="resume-copy">{item.body}</blockquote>
              </figure>
            ))}
          </div>
        </ResumeSection>
        <ResumeSection id="contact" title="Let’s Build Something Meaningful Together" className="resume-contact">
          <p className="resume-copy">{introContact}</p>
          <ul className="resume-actions" role="list">
            {contactActions.map(action => <li key={action.href}><ActionLink {...action} className="resume-action-card" icon={<PhArrowUp />} /></li>)}
          </ul>
        </ResumeSection>
      </main>
    </ResumeSurface>
  );
}
