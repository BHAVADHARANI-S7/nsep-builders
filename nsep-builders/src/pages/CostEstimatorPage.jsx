import PageHeader from '../components/PageHeader';
import CostEstimator from '../components/CostEstimator';

export default function CostEstimatorPage() {
  return (
    <>
      <PageHeader title="Construction Cost Estimator" text="Get an approximate construction cost based on built-up area, floors and quality." />
      <section className="section">
        <div className="container-x"><CostEstimator /></div>
      </section>
    </>
  );
}
