---
layout: post
title: introduction
order: 1
chapter: home
---

# Kiến trúc Hướng dịch vụ, Dữ liệu lớn và Điện toán Đám mây

Một ứng dụng hiện đại phục vụ hàng triệu người dùng đồng thời không còn nằm gọn trên một máy chủ đơn lẻ. Đằng sau mỗi yêu cầu HTTP hay mỗi truy vấn dữ liệu lớn là cả một hệ sinh thái gồm **hệ thống phân tán**, **nền tảng xử lý dữ liệu quy mô petabyte (Hadoop, Apache Spark)**, **cơ sở dữ liệu NoSQL**, **container & Kubernetes**, cùng quy trình **Hạ tầng dưới dạng mã (IaC)** và quản trị chi phí đám mây (**FinOps**).

Khóa học kết hợp chặt chẽ **kiến thức nền tảng về hệ phân tán – dữ liệu lớn** (Chương 01–12) với **lộ trình triển khai hệ thống thực chiến** (Chương 13–15, *Deploy Track*), giúp sinh viên vừa hiểu nguyên lý thiết kế hệ thống vừa tự tay đóng gói, điều phối và vận hành dịch vụ nhiều tầng trên hạ tầng đám mây.

<div class="content-box insight-box textbook-block" markdown="1">

**Bốn phần chính của khóa học (16 chương, 43 bài tiếng Việt và 62 bài tiếng Anh):**

1. **Điện toán Đám mây & Hệ phân tán (Chương 00–02):** Đặc trưng cốt yếu của cloud, mô hình IaaS/PaaS/SaaS, mô hình triển khai, nguyên lý đồng thuận – nhất quán trong hệ phân tán và khả năng quan sát (*observability*).
2. **Xử lý Dữ liệu lớn & NoSQL (Chương 03–07, 10–11):** Quản lý tài nguyên YARN, lập trình MapReduce, nền tảng và hệ sinh thái **Apache Spark**, cơ sở dữ liệu phân tán NoSQL và thu thập – làm sạch dữ liệu quy mô lớn.
3. **Container, Kubernetes & Đám mây Đa nhà cung cấp (Chương 08–09, 12):** Ảo hóa, Docker, điều phối **Kubernetes**, so sánh dịch vụ AWS / Azure / GCP, kiến trúc multi-cloud và tư duy **FinOps**.
4. **Bảo mật, IaC & Lộ trình Triển khai (Chương 13–15):** Bảo mật triển khai, Terraform/OpenTofu (*Infrastructure as Code*), CI/CD và đồ án triển khai dịch vụ nhiều tầng end-to-end.

</div>

## Ngôn ngữ và cách học

- Các bài giảng tiếng Anh đầy đủ cho Chương 01–15; lộ trình tiếng Việt phủ trọn khung **Chương 00–15** (43 bài giảng chính và bài ứng dụng hiện đại). Dùng nút chuyển ngôn ngữ ở góc trên từng bài để đối chiếu song ngữ Việt – Anh.
- **Khuyến nghị lộ trình:** Bắt đầu từ [Chương 00]({{ site.baseurl }}/contents/vi/chapter00/) và [Chương 01]({{ site.baseurl }}/contents/vi/chapter01/) cho nền tảng đám mây, tiếp tục tuần tự qua dữ liệu lớn (Chương 03–07) và container/Kubernetes (Chương 08–09), rồi thực hành [Lộ trình triển khai (Deploy Track, Chương 15)]({{ site.baseurl }}/contents/vi/chapter15/).
