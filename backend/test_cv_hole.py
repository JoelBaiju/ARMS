import cv2
import numpy as np

def test_detect_hole(image_path: str):
    img = cv2.imread(image_path)
    if img is None:
        print("Image not found")
        return

    h, w = img.shape[:2]
    total_area = h * w
    print(f"Image dimensions: {w}x{h}, Total area: {total_area}")

    # 1. HSV Color Segmentation for Non-Fabric / Skin / Background Exposure (Holes)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    h_chan, s_chan, v_chan = cv2.split(hsv)

    # Calculate main fabric color (mode / median of outer border)
    border_mask = np.ones((h, w), dtype=uint8 = np.ones((h, w), dtype=np.uint8))
    border_mask[int(h*0.25):int(h*0.75), int(w*0.25):int(w*0.75)] = 0
    bg_s_median = np.median(s_chan[border_mask == 1])
    bg_v_median = np.median(v_chan[border_mask == 1])

    # Delta saturation and delta brightness relative to fabric background
    s_diff = cv2.absdiff(s_chan, int(bg_s_median))
    v_diff = cv2.absdiff(v_chan, int(bg_v_median))
    diff_combined = cv2.addWeighted(s_diff, 0.6, v_diff, 0.4, 0)

    # Otsu or Adaptive Thresholding
    _, thresh = cv2.threshold(diff_combined, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

    # Morphological Open & Close to clean noise and group hole boundaries
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))
    cleaned = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)
    cleaned = cv2.morphologyEx(cleaned, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))

    contours, _ = cv2.findContours(cleaned, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    detections = []

    for cnt in contours:
        area = cv2.contourArea(cnt)
        if 0.005 * total_area < area < 0.70 * total_area:
            x, y, cw, ch = cv2.boundingRect(cnt)
            conf = min(0.98, round(0.80 + (area / total_area) * 0.4, 2))
            detections.append({
                "label": "hole / tear",
                "confidence": conf,
                "bbox": [x, y, x + cw, y + ch],
                "area_percent": round((area / total_area) * 100, 2)
            })

    print("Detections found:", detections)

if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        test_detect_hole(sys.argv[1])
