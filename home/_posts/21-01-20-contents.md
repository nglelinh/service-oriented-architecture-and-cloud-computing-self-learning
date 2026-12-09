---
layout: post
title: contents
chapter: home
order: 2
---

# Tổng quan 16 chương (43 bài tiếng Việt, 62 bài tiếng Anh)

Khóa học gồm Chương 00 đến 15, đi từ nền tảng điện toán đám mây và xử lý dữ liệu phân tán đến điều phối container, quản trị đa đám mây và triển khai hệ thống thực tế.

---

## Phần I. Nền tảng Đám mây và Hệ thống Phân tán (Chương 00–02)

### [Chương 00: Giới thiệu]({{ site.baseurl }}/contents/vi/chapter00/) (1 bài)
Tổng quan lộ trình học tiếng Việt, cấu trúc hệ thống bài giảng và bản đồ liên kết giữa lý thuyết hệ phân tán với thực hành triển khai.

### [Chương 01: Nền tảng điện toán đám mây]({{ site.baseurl }}/contents/vi/chapter01/) (8 bài)
Năm đặc trưng cốt yếu của điện toán đám mây (NIST), mô hình dịch vụ IaaS / PaaS / SaaS, mô hình triển khai công cộng – riêng – lai, cùng các bài toán dịch vụ web và kiến trúc hướng dịch vụ (SOA).

### [Chương 02: Hệ thống phân tán]({{ site.baseurl }}/contents/vi/chapter02/) (2 bài)
Bài toán đồng bộ, định lý CAP, độ tin cậy, sao chép dữ liệu và **khả năng quan sát hệ thống phân tán** (logs, metrics, distributed tracing) trong kiến trúc 2022–2026.

---

## Phần II. Dữ liệu lớn và Cơ sở dữ liệu Phân tán (Chương 03–07, 10–11)

### [Chương 03: Mô hình tính toán và YARN]({{ site.baseurl }}/contents/vi/chapter03/) (2 bài)
Kiến trúc quản lý tài nguyên cụm máy tính YARN và sự chuyển dịch từ xử lý theo lô sang xử lý dòng dữ liệu hiện đại.

### [Chương 04: Hadoop MapReduce]({{ site.baseurl }}/contents/vi/chapter04/) (2 bài)
Mô hình lập trình phân tán Map–Shuffle–Reduce, chịu lỗi trên cụm hàng nghìn nút và vị trí của MapReduce trong hệ sinh thái dữ liệu.

### [Chương 05: Nền tảng Apache Spark]({{ site.baseurl }}/contents/vi/chapter05/) (2 bài)
Tính toán trong bộ nhớ (*in-memory*), cấu trúc RDD, đồ thị DAG và tối ưu hóa thực thi so với MapReduce truyền thống.

### [Chương 06: Hệ sinh thái Spark]({{ site.baseurl }}/contents/vi/chapter06/) (2 bài)
Spark SQL, DataFrame/Dataset, Spark Streaming và tích hợp đường ống xử lý dữ liệu học máy.

### [Chương 07: NoSQL và cơ sở dữ liệu phân tán]({{ site.baseurl }}/contents/vi/chapter07/) (2 bài)
Phân loại NoSQL (Key–Value, Document, Column-family, Graph), đánh đổi nhất quán–sẵn sàng và chọn hệ quản trị phù hợp tải công việc.

### [Chương 10: Nền tảng dữ liệu lớn]({{ site.baseurl }}/contents/vi/chapter10/) (2 bài)
Kiến trúc Data Lake, Data Warehouse và Lakehouse hiện đại cho lưu trữ và truy vấn dữ liệu quy mô lớn.

### [Chương 11: Thu thập và làm sạch dữ liệu]({{ site.baseurl }}/contents/vi/chapter11/) (2 bài)
Đường ống ETL/ELT, thu thập luồng sự kiện (*ingestion*) và chuẩn hóa chất lượng dữ liệu đầu vào.

---

## Phần III. Container, Kubernetes và Đám mây Đa nhà cung cấp (Chương 08–09, 12)

### [Chương 08: Ảo hóa và đóng gói container]({{ site.baseurl }}/contents/vi/chapter08/) (2 bài)
So sánh máy ảo (VM) với container (cgroups, namespaces), viết Dockerfile tối ưu nhiều tầng (*multi-stage build*) và quản lý image.

### [Chương 09: Kubernetes và điều phối container]({{ site.baseurl }}/contents/vi/chapter09/) (2 bài)
Kiến trúc Control Plane và Worker Nodes, đối tượng Pod/Deployment/Service, tự động co giãn tải và khôi phục lỗi.

### [Chương 12: Nhà cung cấp đám mây]({{ site.baseurl }}/contents/vi/chapter12/) (3 bài)
Đối chiếu hệ sinh thái **AWS, Azure, GCP**, kiến trúc đa đám mây (Multi-Cloud) cùng dịch vụ AI quản lý sẵn, và nguyên tắc **FinOps** kiểm soát chi phí đám mây.

---

## Phần IV. Bảo mật, IaC và Lộ trình Triển khai (Chương 13–15)

### [Chương 13: Triển khai và bảo mật]({{ site.baseurl }}/contents/vi/chapter13/) (4 bài)
Quản lý bí mật (*secrets*), kiểm soát truy cập IAM, bảo mật mạng và nguyên tắc triển khai không gián đoạn.

### [Chương 14: Hạ tầng dưới dạng mã (IaC)]({{ site.baseurl }}/contents/vi/chapter14/) (2 bài)
Khai báo hạ tầng có thể kiểm soát phiên bản và tái lập bằng OpenTofu/Terraform.

### [Chương 15: Lộ trình triển khai (Deploy Track)]({{ site.baseurl }}/contents/vi/chapter15/) (5 bài)
Chuỗi thực hành từng bước từ kết nối mạng, Docker Compose cục bộ, OpenTofu/Terraform, quan sát hệ thống và CI/CD đến đồ án hoàn chỉnh.

---

## Tài liệu tham khảo chuẩn mực

- Martin Kleppmann, *Designing Data-Intensive Applications*, O'Reilly Media.
- Brendan Burns, *Designing Distributed Systems*, O'Reilly Media.
- Bill Chambers, Matei Zaharia, *Spark: The Definitive Guide*, O'Reilly Media.
- Tom White, *Hadoop: The Definitive Guide*, O'Reilly Media.

---

*English summary: **Service-Oriented Architecture & Cloud Computing** offers complete English coverage across Chapters 01–15 alongside a **43-lesson Vietnamese track (Chapters 00–15)** covering cloud fundamentals, distributed systems, Hadoop/Spark, NoSQL, Docker/Kubernetes, multi-cloud FinOps, Terraform/OpenTofu IaC, and an end-to-end Deploy Track. Switch between Vietnamese and English directly on each lesson or start at [Chapter 01 (English)]({{ site.baseurl }}/contents/en/chapter01/).*
