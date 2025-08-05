import Layout from '@theme-original/Layout';

export default function LayoutWrapper(props) {
  return (
    <div className="mu-root">
      <Layout {...props} />
    </div>
  );
}
