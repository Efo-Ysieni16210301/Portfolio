import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  CreditCard,
  Languages,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Store,
  Wallet,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Nech Work Marketplace — Engineering Case Study",
  description:
    "Engineering decisions behind Nech Work: a multi-vendor marketplace with seller workflows, Chapa payments, moderation, and digital fulfillment.",
};

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "MongoDB",
  "Firebase Authentication",
  "Chapa",
  "Tailwind CSS",
  "Vercel",
];

const workflows = [
  {
    number: "01",
    title: "Seller onboarding",
    detail:
      "Registration creates a seller account, not an active store. Administrative approval is a separate state transition and prerequisite for selling.",
  },
  {
    number: "02",
    title: "Product moderation",
    detail:
      "A product remains unpublished until it passes moderation. Seller approval and product approval are independent controls.",
  },
  {
    number: "03",
    title: "Purchase and fulfillment",
    detail:
      "Checkout creates a pending transaction. Verified payment enables digital fulfillment; physical fulfillment follows a separate delivery lifecycle.",
  },
  {
    number: "04",
    title: "Post-purchase trust",
    detail:
      "Review eligibility is derived from a verified purchase. Buyer-seller communication is kept within authenticated marketplace accounts.",
  },
];

const challenges = [
  {
    title: "Multi-vendor marketplace architecture",
    context:
      "A shared catalog contains inventory owned by independent sellers. Seller ownership must survive listing changes and flow into order accounting.",
    decision:
      "Keep buyer checkout distinct from seller-specific fulfillment and accounting. This lets each seller progress independently; the tradeoff is that parent order totals, refunds, and seller payouts need explicit reconciliation.",
  },
  {
    title: "Commission and payout tracking",
    context:
      "Every sale has a gross amount, platform commission, and seller proceeds; these amounts need to remain explainable after catalog prices change.",
    decision:
      "Record order-time amounts against the transaction and derive payout eligibility from those records. The tradeoff is additional ledger state, in exchange for auditable balances and reconciliation.",
  },
  {
    title: "Payment processing",
    context:
      "A return from checkout is not proof of settlement. Network retries and repeated provider notifications can also replay the same payment outcome.",
    decision:
      "Use a trusted Chapa verification result as the payment-state transition. Make downstream commission and entitlement updates idempotent so the same transaction cannot be applied twice.",
  },
  {
    title: "Verified reviews",
    context:
      "A review endpoint that accepts a user-supplied order reference can be abused to manufacture purchase history.",
    decision:
      "Resolve review eligibility from persisted order data and the authenticated buyer, rather than trusting client-provided purchase claims.",
  },
  {
    title: "Product moderation",
    context:
      "Seller eligibility and listing quality are different risks; approving a seller does not establish that each product is suitable to publish.",
    decision:
      "Maintain separate seller and product approval decisions. This adds moderation work but prevents one approval from implicitly publishing all inventory.",
  },
  {
    title: "Buyer-seller messaging",
    context:
      "A messaging feature creates a new access path to buyer and seller data and can expose conversations across account boundaries if poorly scoped.",
    decision:
      "Authorize every read and write against conversation membership; do not treat a conversation identifier as sufficient authority.",
  },
  {
    title: "Digital product delivery",
    context:
      "Digital goods have no shipping checkpoint. A mistaken entitlement can expose the full product immediately and may be difficult to reverse.",
    decision:
      "Gate access on verified payment and derive entitlement from the buyer’s paid order. Keep fulfillment authorization separate from a public or guessable asset URL.",
  },
  {
    title: "Trust and fraud prevention",
    context:
      "No single control establishes marketplace trust; seller onboarding, catalog quality, payment, fulfillment, and feedback fail in different ways.",
    decision:
      "Apply controls at each transition and retain enough order and moderation history to investigate disputes. The cost is more state and operational tooling.",
  },
];

const principles = [
  {
    icon: Store,
    title: "Seller lifecycle",
    text: "Seller approval is a prerequisite for store operation, not a cosmetic account property.",
  },
  {
    icon: BadgeCheck,
    title: "Listing publication",
    text: "Publication requires product approval independently of seller status.",
  },
  {
    icon: CreditCard,
    title: "Payment-backed state",
    text: "The client return path does not determine the canonical payment outcome.",
  },
  {
    icon: PackageCheck,
    title: "Fulfillment by product type",
    text: "Physical delivery and digital entitlement have different state transitions.",
  },
  {
    icon: ShieldCheck,
    title: "Purchase-proven reviews",
    text: "The authenticated buyer and persisted order jointly determine review eligibility.",
  },
  {
    icon: Wallet,
    title: "Transparent marketplace economics",
    text: "Order-level financial records make commission and payout calculations traceable.",
  },
];

export default function NechWorkCaseStudy() {
  return (
    <main className="case-study-page marketplace-page">
      <header className="case-study-nav">
        <Link className="case-study-back" href="/#projects">
          <ArrowLeft size={16} /> Back to selected work
        </Link>
        <span>ENGINEERING CASE STUDY</span>
      </header>

      <section className="case-study-hero marketplace-hero">
        <div className="case-study-hero-inner">
          <div className="case-study-eyebrow">
            <span>SYSTEM DESIGN</span>
            <span>MULTI-VENDOR COMMERCE</span>
          </div>
          <h1>Nech Work<br />Marketplace</h1>
          <p className="case-study-deck">
            Engineering a marketplace for Ethiopian products and services, with separate
            workflows for seller approval, catalog moderation, payment, and fulfillment.
          </p>
          <div className="case-study-actions">
            <a className="case-study-primary" href="https://nechwork.vercel.app/" target="_blank" rel="noreferrer">
              Visit the live marketplace <ArrowUpRight size={16} />
            </a>
            <a className="case-study-secondary" href="#architecture">Architecture and tradeoffs</a>
          </div>
          <div className="case-study-tech-stack" aria-label="Technology stack">
            {stack.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="case-study-meta">
            <div><span>APPLICATION</span><strong>Next.js · TypeScript</strong></div>
            <div><span>PERSISTENCE</span><strong>MongoDB</strong></div>
            <div><span>IDENTITY / PAYMENTS</span><strong>Firebase · Chapa</strong></div>
            <div><span>FULFILLMENT</span><strong>Physical + digital</strong></div>
          </div>
        </div>
      </section>

      <div className="case-study-layout">
        <aside className="case-study-rail">
          <span>CASE FILE / 02</span>
          <p>Architecture review<br />Commerce workflows</p>
          <nav className="case-study-toc" aria-label="Case study contents">
            <a href="#executive-summary">Summary</a>
            <a href="#problem">Problem</a>
            <a href="#requirements">Requirements</a>
            <a href="#architecture">Architecture</a>
            <a href="#workflows">Workflows</a>
            <a href="#payments">Payments</a>
            <a href="#trust">Trust</a>
            <a href="#challenges">Challenges</a>
            <a href="#implementation">Implementation</a>
            <a href="#outcomes">Outcomes</a>
            <a href="#learning">Lessons</a>
            <a href="#roadmap">Roadmap</a>
          </nav>
          <a href="https://nechwork.vercel.app/" target="_blank" rel="noreferrer">
            Open live site <ArrowUpRight size={14} />
          </a>
        </aside>

        <article className="case-study-content">
          <section className="case-study-section" id="executive-summary">
            <span className="case-study-index">01 / EXECUTIVE SUMMARY</span>
            <h2>Order state crosses several trust boundaries.</h2>
            <p>
              Nech Work is a multi-vendor marketplace for Ethiopian products and services.
              It supports physical and digital products, buyer-seller messaging, order and
              delivery tracking, and an Amharic/English interface.
            </p>
            <p>
              The central engineering concern is the sequence of state changes. A seller
              must be approved before operating; a product must be approved before
              publication; a payment must be verified before paid fulfillment; and a review
              must be backed by a purchase. Each rule protects a different boundary.
            </p>
            <div className="case-study-callout">
              <ShieldCheck size={23} />
              <p><strong>Invariant</strong> Never infer authorization or fulfillment eligibility from a client-visible status alone; evaluate it from the persisted actor, order, and payment state.</p>
            </div>
          </section>

          <section className="case-study-section" id="problem">
            <span className="case-study-index">02 / PROBLEM STATEMENT</span>
            <h2>Catalog, checkout, and fulfillment have different owners.</h2>
            <p>
              A marketplace order is not just a cart total. It contains items owned by
              sellers, creates a platform commission and seller proceeds, and may require
              physical delivery or digital access. The catalog and order also change over
              time: product details and prices can be edited after a purchase.
            </p>
            <p>
              The system therefore needs durable purchase-time data, clear seller ownership,
              separately controlled publication and payment transitions, and authorization
              checks at the operations that expose seller, buyer, or digital-product data.
              These constraints guided the domain boundaries.
            </p>
            <div className="case-study-role-grid marketplace-participants">
              {[
                ["01", "Buyer"],
                ["02", "Seller"],
                ["03", "Marketplace admin"],
                ["04", "Payment provider"],
              ].map(([number, role]) => (
                <div className="case-study-role" key={role}>
                  <span>{number}</span><strong>{role}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="requirements">
            <span className="case-study-index">03 / BUSINESS REQUIREMENTS</span>
            <h2>Define the conditions for each state transition.</h2>
            <ul className="case-study-check-list">
              <li>Require seller approval before a store can operate.</li>
              <li>Require product approval before a listing is visible to buyers.</li>
              <li>Allow reviews only when the reviewer has a verified purchase.</li>
              <li>Track the platform commission and seller share for marketplace sales.</li>
              <li>Make digital product access conditional on successful payment verification.</li>
              <li>Support physical and digital inventory with distinct fulfillment states.</li>
              <li>Support buyer-seller messaging, administration, authentication, and authorization.</li>
              <li>Offer a bilingual Amharic and English shopping experience.</li>
            </ul>
          </section>

          <section className="case-study-section" id="architecture">
            <span className="case-study-index">04 / SOLUTION ARCHITECTURE</span>
            <h2>Separate identity, commerce state, and payment responsibilities.</h2>
            <p>
              The application uses Next.js, React, and TypeScript, with MongoDB for
              marketplace data, Firebase Authentication for identity, Chapa for checkout,
              and Vercel for deployment. These are separate system boundaries: a Firebase
              identity is not itself a seller approval; a checkout redirect is not a
              verified payment; and a product record is not an entitlement to its digital
              content.
            </p>
            <div className="case-study-architecture">
              <div><span>01 / CLIENT</span><strong>Next.js · React · Tailwind CSS</strong><p>Storefront and role-oriented management interfaces.</p></div>
              <div><span>02 / DOMAIN</span><strong>TypeScript</strong><p>Application rules for sellers, listings, orders, reviews, and fulfillment.</p></div>
              <div><span>03 / IDENTITY</span><strong>Firebase Authentication</strong><p>Authentication is distinct from marketplace roles and approval state.</p></div>
              <div><span>04 / PERSISTENCE</span><strong>MongoDB</strong><p>Document storage for catalog and transaction-oriented marketplace data.</p></div>
              <div><span>05 / PAYMENT</span><strong>Chapa</strong><p>External checkout and payment outcome verification.</p></div>
              <div><span>06 / DEPLOYMENT</span><strong>Vercel</strong><p>Application hosting and deployment.</p></div>
            </div>
            <p className="case-study-caption">
              MongoDB indexes, exact collection schemas, API topology, and Chapa callback or
              verification mechanics are not documented here; the design discussion below
              focuses on the domain decisions required by the product rules.
            </p>
            <div className="case-study-callout">
              <PackageCheck size={22} />
              <p><strong>Document-model tradeoff</strong> Keep mutable catalog documents separate from purchase-time item snapshots. Embedding the purchased title, seller, quantity, and unit price in the order costs storage and requires deliberate snapshot fields, but preserves an auditable receipt if a listing later changes or disappears.</p>
            </div>
            <p className="case-study-caption">
              The supplied project details identify MongoDB but do not include collection
              definitions or index specifications. These are the data invariants the
              marketplace requires; the exact physical schema is intentionally not claimed.
            </p>
          </section>

          <section className="case-study-section" id="workflows">
            <span className="case-study-index">05 / MARKETPLACE WORKFLOWS</span>
            <h2>Model workflows as explicit transitions.</h2>
            <div className="case-study-implementation">
              {workflows.map((workflow) => (
                <div key={workflow.number}>
                  <span>{workflow.number}</span>
                  <h3>{workflow.title}</h3>
                  <p>{workflow.detail}</p>
                </div>
              ))}
            </div>
            <div className="case-study-principle-grid">
              {principles.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon size={19} />
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="payments">
            <span className="case-study-index">06 / PAYMENT PROCESSING DESIGN</span>
            <h2>Keep checkout, payment, accounting, and fulfillment distinct.</h2>
            <p>
              Checkout creation is an intent, not a financial result. The order should
              remain pending until the server confirms the transaction with Chapa. Only
              then should the system record the commission allocation and enable
              fulfillment. A browser redirect is useful for user experience but is not an
              authority for changing payment state.
            </p>
            <div className="case-study-payment-flow">
              {[
                ["01", "Create pending order", "Persist buyer, seller, item, quantity, and purchase-time amounts."],
                ["02", "Start checkout", "Create the Chapa payment attempt and retain its reference."],
                ["03", "Verify payment", "Confirm the result server-side; handle pending, failed, and successful outcomes."],
                ["04", "Record allocation", "Persist commission and seller proceeds against the order."],
                ["05", "Fulfill", "Issue digital entitlement or advance physical delivery state."],
              ].map(([number, title, detail]) => (
                <div key={number}>
                  <span>{number}</span><strong>{title}</strong><p>{detail}</p>
                </div>
              ))}
            </div>
            <div className="case-study-callout marketplace-payment-note">
              <CreditCard size={22} />
              <p><strong>Idempotency boundary</strong> Use the provider transaction reference as a deduplication key. A repeated success notification must not create another commission entry, payout, or digital entitlement.</p>
            </div>
            <p className="case-study-caption">
              The project requirements specify Chapa integration and successful-payment
              verification. The exact callback and reconciliation implementation was not
              provided; idempotency is a required reliability property of this flow.
            </p>
          </section>

          <section className="case-study-section" id="trust">
            <span className="case-study-index">07 / TRUST &amp; MODERATION SYSTEMS</span>
            <h2>Enforce trust at the operation that changes state.</h2>
            <p>
              These controls protect different resources, so they should not collapse into
              a single “verified” flag. Seller approval governs store access; product
              approval governs publication; payment verification governs fulfillment; and
              purchase history governs review eligibility.
            </p>
            <div className="case-study-trust-grid">
              <div><Store size={19} /><strong>Seller authorization</strong><p>Check approval when creating or managing a store.</p></div>
              <div><BadgeCheck size={19} /><strong>Catalog visibility</strong><p>Filter buyer-facing catalog results by product approval state.</p></div>
              <div><CreditCard size={19} /><strong>Payment authorization</strong><p>Require verified payment before issuing a digital entitlement.</p></div>
              <div><ShieldCheck size={19} /><strong>Review authorization</strong><p>Check the authenticated buyer against a qualifying order item.</p></div>
              <div><MessageCircle size={19} /><strong>Conversation access</strong><p>Authorize reads and writes by conversation membership.</p></div>
              <div><Languages size={19} /><strong>Localized content</strong><p>Keep translated labels and content consistent across buyer and seller flows.</p></div>
            </div>
          </section>

          <section className="case-study-section" id="challenges">
            <span className="case-study-index">08 / TECHNICAL CHALLENGES</span>
            <h2>Each feature adds state—and a failure mode.</h2>
            <div className="case-study-challenges">
              {challenges.map((challenge, index) => (
                <div className="case-study-challenge" key={challenge.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.context}</p>
                    <strong>Decision and tradeoff</strong>
                    <p>{challenge.decision}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section" id="implementation">
            <span className="case-study-index">09 / IMPLEMENTATION DETAILS</span>
            <h2>Put invariants at trusted application boundaries.</h2>
            <div className="case-study-implementation">
              <div><span>01</span><h3>Identity is not a role</h3><p>Firebase identifies the account. Marketplace authorization still needs to evaluate application-owned roles, seller approval, order ownership, and administrative permissions.</p></div>
              <div><span>02</span><h3>Separate mutable catalog from order history</h3><p>Orders need purchase-time item and price snapshots. Referencing only the current product document makes historical totals dependent on later edits or deletion.</p></div>
              <div><span>03</span><h3>Persist financial facts, not just totals</h3><p>Store the gross amount, commission basis, and seller proceeds with the order or its ledger entries. Aggregates are useful for dashboards but insufficient for explaining a payout.</p></div>
              <div><span>04</span><h3>Separate payment from fulfillment</h3><p>A paid order can still be awaiting shipment; digital access can be granted without a delivery scan. One boolean “complete” field loses these distinctions.</p></div>
              <div><span>05</span><h3>Derive review eligibility from orders</h3><p>Validate the buyer and purchased item on the server. Client-provided identifiers are references to check, not proof.</p></div>
              <div><span>06</span><h3>Scope messaging by membership</h3><p>Conversation IDs are not credentials. Check participant membership on every read and write operation.</p></div>
            </div>
          </section>

          <section className="case-study-section" id="outcomes">
            <span className="case-study-index">10 / RESULTS AND OUTCOMES</span>
            <h2>Implemented scope and measurable outcomes.</h2>
            <p>
              The product scope includes seller and product approval, multi-vendor sales,
              Chapa checkout, commission and payout tracking, physical and digital
              fulfillment, order tracking, buyer-seller messaging, and verified-purchase
              reviews. It also provides an administrative dashboard and an Amharic/English
              interface.
            </p>
            <p>
              The application is deployed on Vercel. No transaction volume, conversion,
              payout latency, seller adoption, or reliability data was supplied; those
              metrics should be instrumented before drawing conclusions about marketplace
              performance.
            </p>
            <div className="case-study-outcome-grid">
              <div><strong>Physical</strong><span>goods with delivery tracking</span></div>
              <div><strong>Digital</strong><span>products gated by payment verification</span></div>
              <div><strong>Amharic</strong><span>alongside English</span></div>
              <div><strong>Multi-seller</strong><span>catalog and seller workflows</span></div>
            </div>
          </section>

          <section className="case-study-section" id="learning">
            <span className="case-study-index">11 / WHAT I LEARNED</span>
            <h2>The strongest decisions clarify what each state means.</h2>
            <ul className="case-study-check-list">
              <li>Authentication, authorization, approval, and publication are related but separate concepts.</li>
              <li>Payment verification is a consistency boundary between an external provider and internal order state.</li>
              <li>Financial records need to preserve the inputs to a payout, not only its final amount.</li>
              <li>Shared checkout does not imply shared fulfillment; physical shipment and digital access have different failure and reversal paths.</li>
              <li>MongoDB’s flexible documents do not remove the need for stable invariants, references, and indexes.</li>
              <li>Trust rules are most reliable when enforced server-side at every operation that changes state or exposes protected data.</li>
            </ul>
          </section>

          <section className="case-study-section" id="roadmap">
            <span className="case-study-index">12 / FUTURE ROADMAP</span>
            <h2>Prioritize correctness and observability before scale.</h2>
            <div className="case-study-future-grid">
              <div><span>01</span><strong>Payment reconciliation</strong><p>Persist provider references, process duplicate notifications safely, and surface pending or mismatched payments for review.</p></div>
              <div><span>02</span><strong>Financial ledger</strong><p>Record append-only commission, adjustment, refund, and payout events; derive balances from the ledger.</p></div>
              <div><span>03</span><strong>Digital entitlements</strong><p>Deliver through authenticated, expiring access and support revocation for refunds or charge disputes.</p></div>
              <div><span>04</span><strong>Moderation audit trail</strong><p>Record decisions, actor, timestamps, and reasons for seller and product approval changes.</p></div>
              <div><span>05</span><strong>Operational metrics</strong><p>Measure payment verification latency, approval queues, fulfillment time, refunds, and review eligibility failures.</p></div>
              <div><span>06</span><strong>Invariant testing</strong><p>Add integration tests for duplicate payment events, unauthorized order access, invalid reviews, and unapproved listings.</p></div>
            </div>
          </section>

          <section className="case-study-end marketplace-end">
            <span>LIVE APPLICATION</span>
            <h2>Nech Work Marketplace</h2>
            <a href="https://nechwork.vercel.app/" target="_blank" rel="noreferrer">
              Visit the live marketplace <ArrowUpRight size={17} />
            </a>
          </section>
        </article>
      </div>
    </main>
  );
}
