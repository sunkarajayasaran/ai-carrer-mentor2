// Utility to export reports as PDF/Printable document
export const downloadReport = (title: string, contentId: string) => {
  const element = document.getElementById(contentId);
  if (!element) {
    alert("Report element not found for export.");
    return;
  }

  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title} - AI Career Mentor Report</title>
        <style>
          body {
            font-family: system-ui, -apple-system, sans-serif;
            color: #0f172a;
            padding: 30px;
            background: #ffffff;
          }
          .header {
            border-bottom: 2px solid #6366f1;
            padding-bottom: 15px;
            margin-bottom: 25px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .logo {
            font-size: 24px;
            font-weight: 800;
            color: #4f46e5;
          }
          .subtitle {
            font-size: 12px;
            color: #64748b;
          }
          .card {
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 20px;
            background: #f8fafc;
          }
          h1, h2, h3 { color: #1e293b; }
          .badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            background: #e0e7ff;
            color: #4338ca;
          }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo">AI Career Mentor</div>
            <div class="subtitle">Official Personal Career Intelligence Report</div>
          </div>
          <div>
            <span class="badge">Generated ${new Date().toLocaleDateString()}</span>
          </div>
        </div>
        ${element.innerHTML}
        <script>
          setTimeout(() => {
            window.print();
          }, 500);
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
