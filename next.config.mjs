export default {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: false },
      { source: "/AWS-CCP-Mock-Exam.html", destination: "/mock-exam", permanent: false },
    ];
  },
};
