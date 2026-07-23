# ARMS Product Design Document

## 1. Information Architecture

Top-level sections:
- Home
- Start Inspection
- Inspection Review
- Inspection History
- Settings

Screens:
1. Home
2. Return Select / Scan
3. Camera
4. Review & Upload
5. Processing
6. Results
7. History
8. Inspection Detail

## 2. User Personas

### Production Operator
- Primary camera user
- Wants one big action: capture and inspect
- Minimal typing, voice and camera preferred

### Quality Inspector
- Reviews AI results
- Confirms or overrides defect decisions
- Needs fast access to defect labels and confidence indicators

### Supervisor
- Wants daily inspection counts and throughput
- Uses History and stats only
- Needs clear success/fail summaries

### Warehouse Staff
- Scans or selects return identifiers
- Tags garment batches
- Needs barcode or manual ID entry fallback

## 3. User Journey (End-to-End)

1. Launch application
2. Home Screen
3. Tap Start Inspection
4. Select Return (scan or manual)
5. Camera opens full screen
6. Capture photo or import from gallery
7. Add more photos or proceed
8. Upload begins automatically
9. Processing screen with status updates
10. Results screen with annotated photo
11. Confirm, retake, or save inspection
12. Return to Home with updated stats

## 4. Screen Flow

Home
→ Start Inspection
→ Return Input (scan or manual)
→ Camera / Gallery
→ Review captured images
→ Upload
→ Processing
→ Results
→ Save
→ Home

## 5. Component Library

- AppLayout
- BottomNav
- CameraViewfinder
- CaptureButton
- GalleryButton
- ImagePreviewStrip
- UploadProgress
- ProcessingStepper
- ResultCard
- DefectChips
- CoachingWalkthrough
- EmptyState
- SkeletonCard

## 6. Design Tokens

Colors:
- Background: #F8FAFC
- Surface: #FFFFFF
- Primary: #0F172A
- Primary Accent: #10B981
- Warning: #F59E0B
- Danger: #EF4444
- Text: #0F172A
- Muted Text: #64748B
- Border: #E2E8F0
- Success: #10B981

Radius:
- Card: 16px
- Button: 14px
- Chip: 10px

Shadow:
- Card: soft elevation 1
- Modal: soft elevation 2

Typography:
- Title 1: 34px, 700
- Title 2: 24px, 700
- Title 3: 20px, 600
- Body: 16px, 400
- Caption: 13px, 400

Spacing:
- xs: 6px
- sm: 12px
- md: 20px
- lg: 28px
- xl: 36px

## 7. Wireframes

### Home
- App header with greeting + date
- Stat cards: Today's Inspections, Passed, Flagged
- Large primary button: Start Inspection
- Horizontal scroll Recent inspections
- Empty state when no inspections yet

### Camera
- Full-bleed viewport
- Top bar: retake, gallery, flash placeholder
- Center capture button
- Bottom: thumbnail strip
- Permission prompt UI if camera denied

### Review
- Stacked photo cards
- Swipe to reorder
- Retake, delete, add photo actions
- Upload button fixed bottom

### Processing
- Centered animated graphic
- Stage text: Uploading, Analyzing Fabric, Detecting Defects
- Cancel button

### Results
- Photo and annotated photo side by side or stacked
- Defect chips with color and label
- Confidence bars
- Buttons: Save, Retake, New Inspection

## 8. Navigation Diagram

- Bottom tabs: Home, Inspect, History
- Camera and Review are modal overlays, not tab destinations
- Back uses system back on Android, top-left back on web

## 9. Responsive Layout Plan

- Mobile base: 360px to 430px width
- Tablet: 768px and 1024px width
- All pages use max-width containers on larger screens
- Bottom nav spans full width on mobile
- History detail uses 2-column cards on tablet and above
- Camera always full-bleed regardless of breakpoint
