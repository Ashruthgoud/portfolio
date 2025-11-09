# Items to Replace or Update in Your Portfolio

## 🔴 CRITICAL - Must Replace/Add

### 1. Case Study Thumbnail Images (MISSING)
**Location**: `public/images/case-studies/`  
**Status**: ⚠️ **FOLDER IS EMPTY - Images are missing!**

**Required Files**:
- `airline-thumbnail.jpg` - For "Airline Reservation System" case study
- `learning-thumbnail.jpg` - For "Intelligent Learning Platform" case study  
- `lingopanda-thumbnail.jpg` - For "Lingopanda App Redesign" case study

**Specifications**:
- Size: 800x600px or 1200x900px (recommended)
- Format: JPG, PNG, or WebP
- Quality: High resolution for web display
- Content: Should represent each project visually

**Impact**: Without these images, case study cards will show placeholder gradients instead of actual project visuals.

---

## ⚠️ REVIEW NEEDED - Verify These

### 2. Experience Dates (Possible Typo)
**File**: `src/data/personalInfo.ts` (Line 65)

**Current**: 
```typescript
period: 'June 2025 – October 2025',
```

**Question**: Is this correct? This is in the future. Did you mean:
- `June 2024 – October 2024` (if already completed)
- `June 2025 – October 2025` (if this is a planned/upcoming internship)

**Action**: Please verify and update if needed.

---

### 3. Social Media Links (Verify They Work)
**Files**: 
- `src/data/personalInfo.ts`
- `src/lib/constants.ts`

**Current Links**:
- LinkedIn: `https://linkedin.com/in/ashruth-goud`
- GitHub: `https://github.com/ashruth-goud`

**Action Required**:
1. ✅ Test both links - make sure they work
2. ✅ Verify your profiles are public and up-to-date
3. ✅ Add more social links if you have them (Behance, Dribbble, etc.)

**To Add More Social Links**:
Edit `src/data/personalInfo.ts`:
```typescript
socialLinks: {
  linkedin: 'https://linkedin.com/in/ashruth-goud',
  github: 'https://github.com/ashruth-goud',
  behance: 'https://behance.net/your-username', // Add if you have
  dribbble: 'https://dribbble.com/your-username', // Add if you have
}
```

---

## ✅ OPTIONAL - Nice to Have

### 4. Profile Photo in Hero Section
**Location**: `public/images/profile/Ashruth_photo.jpg`  
**Status**: ✅ File exists!

**Current**: Photo is not displayed in the portfolio  
**Option**: We can add it to the Hero section if you want

**To Add**: I can update the Hero component to display your photo.

---

### 5. Additional Case Study Images
**Location**: `public/images/case-studies/`

**Optional but Recommended**:
- Screenshots of your designs
- Wireframe images
- User flow diagrams
- Final UI mockups
- Process documentation images

**To Use**: Update case study data in `src/data/caseStudies.ts` to reference these images in the `images` array.

---

### 6. Project Links (If Available)
**File**: `src/data/caseStudies.ts`

**Current**: Case studies don't have live demo links  
**Optional**: If you have:
- Live project URLs
- GitHub repository links
- Behance/Dribbble project links
- Demo videos

**To Add**: Update the `link` field in each case study object:
```typescript
{
  // ... other fields
  link: 'https://your-project-url.com', // Add if available
}
```

---

### 7. Resume/CV Download Link
**File**: `src/data/personalInfo.ts`

**Current**: No resume link  
**Optional**: If you want to add a downloadable resume

**To Add**: 
1. Place your resume PDF in `public/resume.pdf`
2. Update `personalInfo.ts`:
```typescript
resumeUrl: '/resume.pdf',
```

---

## 📋 Summary Checklist

### Must Do (Before Launch):
- [ ] Add 3 case study thumbnail images
- [ ] Verify experience dates (June 2025?)
- [ ] Test all social media links

### Should Do:
- [ ] Verify LinkedIn and GitHub profiles are public
- [ ] Add more social links if available (Behance, Dribbble)
- [ ] Review all case study content for accuracy

### Nice to Have:
- [ ] Add profile photo to Hero section
- [ ] Add more case study images (screenshots, wireframes)
- [ ] Add project demo links
- [ ] Add resume download link

---

## 🎯 Quick Action Items

1. **Add Images** (Priority 1):
   ```
   Add to: public/images/case-studies/
   - airline-thumbnail.jpg
   - learning-thumbnail.jpg
   - lingopanda-thumbnail.jpg
   ```

2. **Verify Dates** (Priority 2):
   - Check if "June 2025" is correct or should be "June 2024"

3. **Test Links** (Priority 3):
   - Open LinkedIn link in browser
   - Open GitHub link in browser
   - Make sure profiles are accessible

---

## ✅ Everything Else is Complete!

All your personal information, education, skills, and case study content is already filled in. The main gaps are:
1. Missing case study images
2. Date verification needed
3. Optional enhancements

---

**Note**: The form placeholders ("Your name", "your.email@example.com", etc.) are correct - they're just hints for users filling out the contact form, not your actual information.

