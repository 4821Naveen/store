# Dokploy Deployment Guide (Split Apps)

This guide explains how to deploy your **Admin Panel** and **Customer App** as separate, independent applications on Dokploy, while keeping them in the same repository.

## Prerequisites
- A Dokploy server installed.
- Your project pushed to a Git provider (GitHub, GitLab, etc.).
- A MongoDB instance (managed by Dokploy or external).

## Method 1: The "Application" Method (Recommended)
This method gives you the most control. You can restart/rebuild one app without affecting the other.

### 1. Deploy Customer App
1.  Go to your Dokploy Dashboard -> Click on your Project.
2.  Click **"Create Service"** -> select **"Application"**.
3.  Name it `shop-customer` (or similar).
4.  **Configuration**:
    - **Build Type**: `Docker` (Select Docker provider).
    - **Repository**: Connect your git repo.
    - **Branch**: `main` (or your branch).
    - **Dockerfile Path**: `/customer-app/Dockerfile`
    - **Context Path**: `/customer-app`
5.  **Environment Variables**:
    - Add `MONGODB_URI`, `JWT_SECRET`, etc.
6.  **Network**:
    - Port: `3000` (Internal port exposed by Dockerfile).
7.  **Domain**: 
    - Add your domain (e.g., `shop.com`).
8.  **Deploy**.

### 2. Deploy Admin App
1.  Create another **"Application"**.
2.  Name it `shop-admin`.
3.  **Configuration**:
    - **Build Type**: `Docker`.
    - **Repository**: Same repo.
    - **Dockerfile Path**: `/admin-app/Dockerfile`
    - **Context Path**: `/admin-app` 
    - ** IMPORTANT**: The context path is crucial so it finds the correct files.
4.  **Environment Variables**:
    - Add `MONGODB_URI`, `JWT_SECRET`, etc.
5.  **Network**:
    - Port: `85` (Based on your updated Dockerfile).
6.  **Domain**:
    - Add your domain (e.g., `admin.shop.com`).
7.  **Deploy**.

---

## Method 2: The "Docker Compose" Method
If you prefer to manage them as a single stack (easier initial setup, but coupled lifecycles), use the provided `docker-compose.prod.yml`.

1.  Go to Dokploy -> Project -> **"Create Service"** -> **"Compose"**.
2.  Name it `shop-stack`.
3.  **Configuration**:
    - **Repository**: Connect your repo.
    - **Compose Path**: `/docker-compose.prod.yml` (Use the file I created).
4.  **Environment Variables**:
    - You must define `MONGODB_URI`, `JWT_SECRET`, `NEXT_PUBLIC_SHOP_URL`, `NEXT_PUBLIC_ADMIN_URL` in the Environment tab.
5.  **Deploy**.

## Key Notes
- **Shared Volumes**: Both methods assume they don't share files *except* maybe user uploads. If using Method 1, you might need a shared volume or S3 for uploads if they need to access the same images.
- **Database**: Ensure both apps point to the SAME `MONGODB_URI` to share data.
