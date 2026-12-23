import PageHeadder from "../components/PageHeadder";

export default function Careers() {
    return (
        <>
            <PageHeadder quote="Careers" showYouAre={false} />
            <section className="showcase-container legacy-notice" aria-labelledby="career-inquiries">
                <h2 id="career-inquiries">Career inquiries</h2>
                <p>Email us to ask about opportunities at MIBAiO.</p>
                <a className="showcase-button" href="mailto:contact@mibaio.in?subject=Careers%20at%20MIBAiO">
                    Email MIBAiO
                </a>
            </section>
        </>
    );
}
